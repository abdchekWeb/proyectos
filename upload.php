<?php
// Configuración de cabeceras para permitir peticiones Ajax y devolver JSON
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *'); 

// Carpeta real de destino del servidor
$target_dir = __DIR__ . '/assets/img/';

// Si la carpeta de imágenes no existiese por error (aunque existe), la intentaremos crear por seguridad:
if (!is_dir($target_dir)) {
    mkdir($target_dir, 0755, true);
}

// Inicializamos la respuesta por defecto en formato Error
$response = [
    'success' => false,
    'message' => 'No se recibió ningún archivo.',
    'path' => null
];

// Comprobamos si la petición envió un archivo bajo el nombre de input 'image_file'
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['image_file'])) {
    
    $file = $_FILES['image_file'];
    
    // Verificamos si hubo algún error a nivel de protocolo (ej. archivo muy grande que tiró el apache)
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $response['message'] = 'Error en la subida. Código de servidor: ' . $file['error'];
        echo json_encode($response);
        exit;
    }

    // Nombre original del archivo limpiado de espacios raros
    $fileName = basename($file['name']);
    $fileName = preg_replace("/[^a-zA-Z0-9.\-_]/", "", $fileName);
    
    // Ruta completa física dentro del disco duro de este ordenador
    $target_file = $target_dir . $fileName;

    // Validación estricta antihacking (solo permitir formatos de imagen comunes)
    $imageFileType = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));
    $valid_extensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    
    if (!in_array($imageFileType, $valid_extensions)) {
        $response['message'] = 'Por seguridad, el Servidor solo acepta archivos JPG, JPEG, PNG, GIF o WEBP.';
        echo json_encode($response);
        exit;
    }
    
    // Validación extra: Verificar si de verdad los bytes cuadran con una imagen, evitando que disfracen un .exe
    $check = getimagesize($file['tmp_name']);
    if ($check === false) {
        $response['message'] = 'El archivo está corrupto o es un archivo falso disfrazado de foto.';
        echo json_encode($response);
        exit;
    }

    // ACCIÓN MAESTRA DEL SERVIDOR:
    // Movemos el archivo desde la memoria RAM temporal hacia nuestro disco duro en assets/img/
    if (move_uploaded_file($file['tmp_name'], $target_file)) {
        // ÉXITO
        $response['success'] = true;
        $response['message'] = 'La imagen se subió físicamente con gran éxito.';
        $response['path'] = 'assets/img/' . $fileName; 
    } else {
        $response['message'] = 'Hubo un error del sistema operativo tratando de pegar el archivo en assets/img/. Comprueba permisos.';
    }
}

// Emitir respuesta
echo json_encode($response);
exit;
?>
