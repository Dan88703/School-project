<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hurtownia papiernicza</title>
    <link rel="stylesheet" href="./styl.css">
</head>

<body>
    <header>
        <h1>W naszej hurtowni kupisz najtaniej</h1>
    </header>
   
    <aside class="left">
        <h3>Ceny wybranych artykułów w hurtowni:</h3>
        <table>
           <?php
             $conn = mysqli_connect("localhost", "root", "", "sklep");
             if(!$conn){
                die("Error" . mysqli_error($conn));
             }
             $zap = mysqli_query($conn, "SELECT nazwa, cena FROM towary ORDER BY nazwa ASC LIMIT 4;");

             while($row = mysqli_fetch_assoc($zap)){
                echo "<tr>";
                echo "<td>" . $row['nazwa'] . "</td>";
                echo "<td>" . $row['cena'] . "</td>";
                echo "</tr>";
             }

           ?>
        </table>
    </aside>
    <aside class="right">
        <img src="./materialy2/zakupy2.png">
        <h3>Kontakt</h3>
        telefon: <br>
        111222333 <br>
        e-mail:<br>
        <a href="mailto:hurt@wp.pl">hurt@wp.pl</a>
    </aside>
    <main>
        <h3>Ile będą kosztować Twoje zakupy?</h3>
        wybierz artykuł:<select name="artykuł" id="artykuł">
            <option value="Zeszyt60 kartek">Zeszyt60 kartek</option>
            <option value="Zeszyt 32 kartki">Zeszyt 32 kartki</option>
            <option value="Cyrkiel">Cyrkiel</option>
            <option value="Linijka 30 cm">Linijka 30 cm</option>
            <option value="Ekierka">Ekierka</option>
            <option value=" Linijka 50 cm">Linijka 50 cm</option>
        </select><br>
        liczba sztuk:<input type="number" value="1">
        <form method="POST" action="">
            <input type="submit">
        </form>
    </main>
    <footer>
        <h4>Witrynę wykonał PESEL</h4>
    </footer>
</body>

</html>