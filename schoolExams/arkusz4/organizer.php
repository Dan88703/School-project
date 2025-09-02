<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sierpniowy kalendarz</title>
    <link rel="stylesheet" href="./styl5.css">
</head>
<body>
    <header class="one"><h1>Organizer: SIERPIEŃ</h1></header>
    <header class="two">
        <form method="POST" action="#">
            Zapisz wydarzenie:<input type="text" name="text">
            <input type="submit" name="sub" value="ok">
            <?php
            $conn = mysqli_connect("localhost" , 'root', "" , "kalendarz");
            if(isset($_POST['sub'])){
                $tex = $_POST['text'];
                $pyt = mysqli_query($conn, "UPDATE zadania SET wpis ='" .  $tex . "'WHERE dataZadania LIKE '2020-08-09';");
            }
            ?>
        </form>
    </header>
    <header class="tri">
        <img src="./zad5/logo2.png" alt="sierpień">
    </header>
    <main>
       <?php
        $pyt1 = mysqli_query($conn, "SELECT dataZadania, wpis FROM zadania WHERE miesiac LIKE 'sierpien';");
        while($row = mysqli_fetch_assoc($pyt1)){
            echo "<section>" . "<h5>" . $row['wpis'] . "</h5>" . "</section>";
        }
        mysqli_close($conn)
       ?>
    </main>
    <footer>Stronę wykonał:Daniil Kh</footer>
</body>
</html>