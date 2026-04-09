<?php
include "conectar.php";

$codigo = $_POST['codigo'];
$nome = $_POST['nome'];
$descricao = $_POST['descricao'];
$preco = $_POST['preco'];
$quantidade = $_POST['quantidade'];

$sql = "UPDATE produtos 
        SET nome='$nome', descricao='$descricao', preco='$preco', quantidade='$quantidade'
        WHERE codigo=$codigo";

$conn->query($sql);

echo "ok";
?>