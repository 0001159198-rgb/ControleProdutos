<?php
include "conectar.php";

$codigo = $_POST['codigo'];

$conn->query("DELETE FROM produtos WHERE codigo = $codigo");

echo "ok";
?>