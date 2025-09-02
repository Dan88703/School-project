<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sklep papierniczy</title>
    <link rel="stylesheet" href="./styl.css">
</head>

<body>
    <header>
        <h1>W naszym sklepie internetowym kupisz
            najtaniej</h1>
    </header>
    <aside class="left">
        <h3>Promocja 15% obejmuje artykuły:</h3>
        <ul>
            <?php
            $conn = mysqli_connect("localhost", "root", "", "sklep");
            if(!$conn){
                die('Error'. mysqli_error());
            }
            $zap = mysqli_query($conn, "SELECT nazwa FROM towary WHERE promocja = 1;");

while($row = mysqli_fetch_assoc($zap)){
    echo "<li>" . $row["nazwa"] . "</li>";
}

            ?>
        </ul>
    </aside>
    <main>
        <h3>Cena wybranego artykułu w promocji</h3>
        <form method='post' action=''>
        <select name="produkty" id="produkty">
            <option>Gumka do mazania</option>
            <option>Cienkopis</option>
            <option>Pisaki 60szt.</option>
            <option>Markery 4szt.</option>
        </select>  
        <input type="submit" name='send' value='Wybierz'>
        </form>
      <?php
      if(isset($_POST['send'])){
        $zap = mysqli_query($conn, "SELECT cena FROM towary WHERE nazwa = 'cienkopis';");
      }
      mysqli_close($conn)
      ?>
    </main>
    <aside class="right">
        <h3>Kontakt</h3>
        <form>
            <label for="contact"></label>
            telefon:123123123</br>
            e-mail: <a href="mailto:bok@sklep.pl">bok@sklep.pl</a>
        </form>
    </aside>
    <footer>
        <h4>Autor strony:PESEL</h4>
    </footer>
</body>

</html>