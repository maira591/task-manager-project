# Script para generar documento Word profesional - COMPLETO
# Plan de Pruebas + Reporte de Ejecucion + Guion de Video
# TaskManager - Sistema de Gestion de Tareas

param(
    [string]$OutputPath = "C:\Users\DevTestEducation\Documents\Proyecto\task-manager-project\testing\Informe_Pruebas_TaskManager.docx"
)

try {
    Write-Host "Generando documento Word..." -ForegroundColor Cyan
    
    Add-Type -AssemblyName System.Drawing
    
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    
    $doc = $word.Documents.Add()
    $sel = $word.Selection
    
    $doc.PageSetup.TopMargin = [float]72
    $doc.PageSetup.BottomMargin = [float]72
    $doc.PageSetup.LeftMargin = [float]72
    $doc.PageSetup.RightMargin = [float]72
    
    $cAzul = [System.Drawing.Color]::FromArgb(0, 51, 102)
    $cAzulOsc = [System.Drawing.Color]::FromArgb(0, 37, 74)
    $cVerde = [System.Drawing.Color]::FromArgb(0, 128, 64)
    $cGris = [System.Drawing.Color]::FromArgb(80, 80, 80)
    $cBlanco = [System.Drawing.Color]::White
    $cFondo = [System.Drawing.Color]::FromArgb(235, 241, 247)
    $cCodigo = [System.Drawing.Color]::FromArgb(30, 30, 30)

    # Pre-build ALL table data (comma-separated @() items to preserve 2D array structure)
    $t_alcance = @("Autenticacion","Inicio de sesion con credenciales validas","Alta"), @("Autenticacion","Inicio de sesion con credenciales invalidas","Alta"), @("Autenticacion","Inicio de sesion con email no registrado","Alta"), @("Autenticacion","Inicio de sesion con campos vacios","Media"), @("Tareas","Listar tareas del usuario autenticado","Alta"), @("Tareas","Crear nueva tarea con datos validos","Alta"), @("Tareas","Validar titulo obligatorio en tareas","Alta"), @("Tareas","Validar titulo con solo espacios en blanco","Media"), @("Tareas","Editar tarea existente (cambiar estado)","Alta"), @("Tareas","Eliminar tarea existente","Alta"), @("Tareas","Eliminar tarea inexistente (caso borde)","Media"), @("Dashboard","Visualizar estadisticas del usuario","Alta")
    $t_hw = @("CPU","AMD Ryzen 7 3700X","8 nucleos, 16 procesadores logicos"), @("Memoria RAM","16 GB DDR4","7.7 GB en uso, 8.2 GB disponible"), @("Disco duro","SSD NVMe","Almacenamiento principal"), @("Perifericos","Teclado, mouse, monitor","Estandar")
    $t_sw = @("Sistema operativo","Windows 11 Pro (64 bits)"), @("Entorno de ejecucion","Node.js v18+"), @("Servidor HTTP","Modulo http nativo de Node.js"), @("API base","http://localhost:3000/api"), @("Almacenamiento","Archivo JSON (database/db.json)"), @("Navegador","Google Chrome / Microsoft Edge"), @("Editor de codigo","Visual Studio Code")
    $t_herramientas = @("Script run-tests.js","Ejecucion automatizada de casos de prueba via API"), @("Consola / Terminal","Visualizacion de resultados de pruebas"), @("Navegador web","Verificacion visual del frontend"), @("Postman / Thunder Client","Pruebas manuales complementarias (opcional)")
    $t_chequeo = @("Hardware","CPU","AMD Ryzen 7 3700X - 8 nucleos - OK"), @("Hardware","Memoria RAM","16 GB DDR4 - OK"), @("Hardware","Disco duro","SSD NVMe - OK"), @("Sistema Operativo","SO","Windows 11 Pro 64 bits - OK"), @("Entorno de ejecucion","Node.js","v18 o superior - OK"), @("Servidor","Backend TaskManager","node backend/server.js - OK"), @("API","Endpoints REST","http://localhost:3000/api/* - OK"), @("Base de datos","Archivo JSON","database/db.json - OK"), @("Frontend","HTML + CSS + JS","Carga en navegador en :3000 - OK"), @("Herramienta de pruebas","Script automatizado","testing/run-tests.js - OK"), @("Red","Localhost","Sin dependencia de red externa - OK"), @("Usuarios de prueba","Usuario demo","maira@taskmanager.com / 1234 - OK")
    $t_crono = @("Diseno de casos de prueba","28 de mayo de 2026","Aprendiz ADSO"), @("Preparacion del entorno de pruebas","29 de mayo de 2026","Aprendiz ADSO"), @("Ejecucion de pruebas automatizadas","30 de mayo de 2026","Aprendiz ADSO"), @("Documentacion de resultados","30 de mayo de 2026","Aprendiz ADSO"), @("Verificacion y revision final","30 de mayo de 2026","Aprendiz ADSO")
    $t_riesgos = @("El servidor backend no se inicia","Alto","Baja","Verificar Node.js y ejecutar npm init"), @("Base de datos corrupta o vacia","Medio","Baja","Eliminar db.json y reiniciar servidor"), @("Puerto 3000 ocupado","Medio","Media","Cerrar proceso o cambiar puerto"), @("Error de conexion de red local","Bajo","Baja","Verificar firewall y localhost")
    $t_encabezado = @("Nombre del sistema","TaskManager - Sistema de Gestion de Tareas"), @("Version del sistema","1.0"), @("Fecha de ejecucion","30 de mayo de 2026"), @("Responsable","Aprendiz ADSO - Grupo 3119752"), @("Entorno de pruebas","Localhost - Windows 11 Pro - Node.js"), @("Herramienta utilizada","Script automatizado run-tests.js"), @("Duracion de la ejecucion","Aproximadamente 2 segundos (12 casos)")
    $t_resumen = @("Total de casos disenados","12"), @("Total de casos ejecutados","12"), @("Casos aprobados","12"), @("Casos fallidos","0"), @("Observaciones","0"), @("Porcentaje de aprobacion","100%")
    $t_mod_auth = @("CP-01","Login credenciales validas","Usuario en BD","success: true","success: true - OK","APROBADO"), @("CP-02","Login contrasena incorrecta","Usuario en BD","success: false","success: false","APROBADO"), @("CP-03","Login email no registrado","Email inexistente","success: false","success: false","APROBADO"), @("CP-04","Login campos vacios","Ninguna","success: false","success: false","APROBADO")
    $t_mod_tareas = @("CP-05","Listar tareas","Usuario con tareas","Array con tareas","3 encontradas","APROBADO"), @("CP-06","Crear tarea","Usuario autenticado","success: true","Tarea ID 4 creada","APROBADO"), @("CP-07","Validar titulo obligatorio","Ninguna","success: false","Rechazado con mensaje","APROBADO"), @("CP-08","Validar solo espacios","Ninguna","success: false","Rechazado con trim()","APROBADO"), @("CP-09","Editar estado","Tarea ID 1 existe","success: true","Estado actualizado","APROBADO"), @("CP-10","Eliminar tarea","Tarea ID 3 existe","success: true","Tarea eliminada","APROBADO"), @("CP-11","Eliminar inexistente","ID 999 no existe","success: false","Tarea no encontrada","APROBADO")
    $t_mod_dash = , @("CP-12","Visualizar estadisticas","Usuario con tareas","Objeto con stats","Estadisticas correctas","APROBADO")
    $t_consolidada = @("CP-01","Login credenciales validas","success: true","success: true","APROBADO"), @("CP-02","Login contrasena incorrecta","success: false","success: false","APROBADO"), @("CP-03","Login email no registrado","success: false","success: false","APROBADO"), @("CP-04","Login campos vacios","success: false","success: false","APROBADO"), @("CP-05","Listar tareas del usuario","Array con tareas","3 tareas encontradas","APROBADO"), @("CP-06","Crear tarea datos validos","success: true","success: true","APROBADO"), @("CP-07","Validar titulo obligatorio","success: false","false - Titulo obligatorio","APROBADO"), @("CP-08","Validar solo espacios","success: false","false - Titulo obligatorio","APROBADO"), @("CP-09","Editar estado de tarea","success: true","success: true","APROBADO"), @("CP-10","Eliminar tarea existente","success: true","success: true","APROBADO"), @("CP-11","Eliminar tarea inexistente","success: false","success: false","APROBADO"), @("CP-12","Visualizar dashboard","Objeto con stats","Estadisticas correctas","APROBADO")
    $t_video = @("Herramienta de grabacion","Grabadora de pantalla de Windows (Win + G) u OBS Studio"), @("Formato","MP4 (el instructor indico que el formato es libre)"), @("Duracion estimada","2 a 3 minutos"), @("Resolucion","1920x1080 (full HD)"), @("Audio","Hablar claro, sin apuro"), @("Mouse","Moverlo lento y senalar resultados"), @("Letra chica","Usar Win + '+' (lupa) para acercar")
    $t_firma = @("Elaborado por","Aprendiz ADSO - Grupo 3119752"), @("Fecha","30 de mayo de 2026"), @("Firma","____________________________")

    # Helper inline para crear tablas
    function Hacer-Tabla {
        param($filas, $cols, $enc, $datos, $anchos)
        $rng = $sel.Range
        $t = $doc.Tables.Add($rng, $filas, $cols)
        $t.Borders.InsideLineStyle = [int]1; $t.Borders.OutsideLineStyle = [int]1
        for ($c=0; $c -lt $cols; $c++) {
            $c1 = $t.Cell(1,$c+1); $c1.Range.Text = $enc[$c]; $c1.Range.Font.Bold = [int]1; $c1.Range.Font.Size = 10; $c1.Range.Font.Name = "Calibri"; $c1.Range.Font.Color = $cBlanco; $c1.Shading.BackgroundPatternColor = $cAzul; $c1.Range.ParagraphFormat.Alignment = [int]1
        }
        for ($r=0; $r -lt ($filas-1); $r++) {
            $fila = $datos[$r]
            for ($c=0; $c -lt $cols; $c++) {
                $c1 = $t.Cell($r+2,$c+1); $c1.Range.Text = $fila[$c]; $c1.Range.Font.Size = 9; $c1.Range.Font.Name = "Calibri"
                if ($r % 2 -eq 1) { $c1.Shading.BackgroundPatternColor = $cFondo }
            }
        }
        if ($anchos) { for ($c=0; $c -lt [Math]::Min($anchos.Length,$cols); $c++) { $t.Columns.Item($c+1).Width = [float]$anchos[$c] } }
        $sel.EndKey([int]6) | Out-Null; $sel.TypeParagraph()
    }
    
    function Hacer-Tabla-CV {
        param($datos)
        $filas = $datos.Length + 1
        $rng = $sel.Range; $t = $doc.Tables.Add($rng, $filas, 2)
        $t.Borders.InsideLineStyle = [int]1; $t.Borders.OutsideLineStyle = [int]1
        $c11 = $t.Cell(1,1); $c11.Range.Text = "Campo"; $c11.Range.Font.Bold = [int]1; $c11.Range.Font.Size = 10; $c11.Range.Font.Name = "Calibri"; $c11.Range.Font.Color = $cBlanco; $c11.Shading.BackgroundPatternColor = $cAzul
        $c12 = $t.Cell(1,2); $c12.Range.Text = "Detalle / Valor"; $c12.Range.Font.Bold = [int]1; $c12.Range.Font.Size = 10; $c12.Range.Font.Name = "Calibri"; $c12.Range.Font.Color = $cBlanco; $c12.Shading.BackgroundPatternColor = $cAzul
        for ($i=0; $i -lt $datos.Length; $i++) {
            $fila = $datos[$i]
            $c1 = $t.Cell($i+2,1); $c1.Range.Text = $fila[0]; $c1.Range.Font.Bold = [int]1; $c1.Range.Font.Size = 9; $c1.Range.Font.Name = "Calibri"
            $c2 = $t.Cell($i+2,2); $c2.Range.Text = $fila[1]; $c2.Range.Font.Size = 9; $c2.Range.Font.Name = "Calibri"
            if ($i % 2 -eq 1) { $c1.Shading.BackgroundPatternColor = $cFondo; $c2.Shading.BackgroundPatternColor = $cFondo }
        }
        $t.Columns.Item(1).Width = [float]150; $t.Columns.Item(2).Width = [float]350
        $sel.EndKey([int]6) | Out-Null; $sel.TypeParagraph()
    }
    
    # ===================================================
    # PORTADA
    # ===================================================
    Write-Host "Portada..." -ForegroundColor Yellow
    for ($i=0; $i -lt 6; $i++) { $sel.TypeParagraph() }
    $b1 = $sel.ParagraphFormat.Borders(1); $b1.LineStyle = [int]1; $b1.LineWidth = [int]48; $b1.Color = $cAzul
    $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.Font.Size = 26; $sel.Font.Name = "Calibri"; $sel.Font.Color = $cAzul; $sel.ParagraphFormat.Alignment = [int]1
    $sel.TypeText("PLAN DE PRUEBAS"); $sel.TypeParagraph()
    $sel.TypeText("Y REPORTE DE EJECUCION"); $sel.TypeParagraph(); $sel.TypeParagraph()
    $b2 = $sel.ParagraphFormat.Borders(1); $b2.LineStyle = [int]1; $b2.LineWidth = [int]24; $b2.Color = $cAzul
    $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]0; $sel.Font.Size = 18; $sel.Font.Color = $cGris
    $sel.TypeText("TaskManager - Sistema de Gestion de Tareas")
    $sel.TypeParagraph(); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Size = 12; $sel.Font.Color = $cGris; $sel.Font.Bold = [int]0; $sel.ParagraphFormat.Alignment = [int]0
    $sel.TypeText("Version: 1.0"); $sel.TypeParagraph()
    $sel.TypeText("Fecha: 30 de mayo de 2026"); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.TypeText("Responsable:"); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("Aprendiz ADSO - Grupo 3119752"); $sel.TypeParagraph()
    $sel.Font.Bold = [int]0; $sel.TypeText("Tecnologo en Analisis y Desarrollo de Software"); $sel.TypeParagraph()
    $sel.TypeText("SENA - Centro de Servicios Financieros"); $sel.TypeParagraph()
    $sel.InsertBreak([int]7) | Out-Null
    
    # ===================================================
    # TABLA DE CONTENIDO
    # ===================================================
    Write-Host "Tabla de contenido..." -ForegroundColor Yellow
    $sel.Font.Bold = [int]1; $sel.Font.Size = 18; $sel.Font.Color = $cAzul; $sel.Font.Name = "Calibri"; $sel.ParagraphFormat.Alignment = [int]1
    $sel.TypeText("TABLA DE CONTENIDO"); $sel.TypeParagraph(); $sel.TypeParagraph()
    $tocRange = $sel.Range
    $toc = $doc.TablesOfContents.Add($tocRange)
    $toc.UseHeadingStyles = $true; $toc.IncludePageNumbers = $true; $toc.RightAlignPageNumbers = $true
    $toc.UpperHeadingLevel = 1; $toc.LowerHeadingLevel = 3
    $sel.EndKey([int]6) | Out-Null
    $sel.InsertBreak([int]7) | Out-Null; $sel.TypeParagraph() | Out-Null
    
    # ===================================================
    # CAPITULO 1
    # ===================================================
    Write-Host "Capitulo 1..." -ForegroundColor Yellow
    
    # H1
    $sel.Style = -2; $sel.TypeText("CAPITULO 1: PLAN DE PRUEBAS DE SOFTWARE"); $sel.TypeParagraph()
    
    # 1.1
    $sel.Style = -3; $sel.TypeText("1.1 Introduccion"); $sel.TypeParagraph()
    $sel.Style = -1
    $sel.TypeText("El presente documento constituye el Plan de Pruebas de Software para el sistema TaskManager, un gestor de tareas personales y academicas desarrollado como parte del programa de formacion Tecnologo en Analisis y Desarrollo de Software (ADSO)."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.TypeText("Las pruebas de software son un proceso fundamental en el ciclo de desarrollo, ya que permiten verificar que el sistema cumple con los requisitos funcionales establecidos, identificar errores antes de la puesta en produccion y garantizar la calidad del producto final. Este plan define la estrategia, los casos de prueba, los instrumentos de registro y los criterios de aceptacion para evaluar el correcto funcionamiento de los modulos de autenticacion, gestion de tareas y dashboard del sistema."); $sel.TypeParagraph()
    
    # 1.2
    $sel.Style = -3; $sel.TypeText("1.2 Objetivos"); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.2.1 Objetivo General"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.TypeText("Verificar y documentar el correcto funcionamiento de los modulos funcionales del sistema TaskManager mediante la ejecucion de pruebas de software, asegurando que cumple con los requisitos especificados en la documentacion del proyecto."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.2.2 Objetivos Especificos"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Validar que el modulo de autenticacion permita el acceso solo con credenciales correctas y rechace las incorrectas."); $sel.TypeParagraph()
    $sel.TypeText("- Comprobar que el CRUD de tareas (crear, listar, editar y eliminar) funcione correctamente."); $sel.TypeParagraph()
    $sel.TypeText("- Verificar que el dashboard muestre las estadisticas correctas del usuario."); $sel.TypeParagraph()
    $sel.TypeText("- Identificar y documentar posibles errores o desviaciones del funcionamiento esperado."); $sel.TypeParagraph()
    $sel.TypeText("- Aplicar los instrumentos de registro de pruebas (checklist y tabla de casos) segun lo establecido en el componente formativo."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    # 1.3
    $sel.Style = -3; $sel.TypeText("1.3 Alcance"); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.3.1 Funcionalidades a Probar"); $sel.TypeParagraph()
    Hacer-Tabla -filas 13 -cols 3 -enc @("Modulo","Funcionalidad","Prioridad") -anchos @(120,240,80) -datos $t_alcance
    $sel.Style = -4; $sel.TypeText("1.3.2 Fuera del Alcance"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Pruebas de rendimiento y estres."); $sel.TypeParagraph()
    $sel.TypeText("- Pruebas de seguridad avanzada (penetracion)."); $sel.TypeParagraph()
    $sel.TypeText("- Pruebas en dispositivos moviles."); $sel.TypeParagraph()
    $sel.TypeText("- Pruebas de integracion con servicios externos."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    # 1.4
    $sel.Style = -3; $sel.TypeText("1.4 Estrategia de Pruebas"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.TypeText("Se aplicaran pruebas funcionales de tipo caja negra, enfocadas en verificar que el sistema responde correctamente a las entradas proporcionadas sin necesidad de conocer la estructura interna del codigo."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.4.1 Tipo de Pruebas"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Pruebas unitarias funcionales: Se probaran los endpoints de la API REST mediante peticiones HTTP simuladas."); $sel.TypeParagraph()
    $sel.TypeText("- Pruebas de validacion: Se verificaran los casos borde como campos vacios, credenciales incorrectas e IDs inexistentes."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.4.2 Criterios de Entrada"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- El servidor backend debe estar ejecutandose en http://localhost:3000."); $sel.TypeParagraph()
    $sel.TypeText("- La base de datos debe contener al menos un usuario registrado y tareas de ejemplo."); $sel.TypeParagraph()
    $sel.TypeText("- El archivo database/db.json debe existir con datos precargados."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.4.3 Criterios de Salida"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.Font.Bold = [int]1; $sel.TypeText("Aprobado: "); $sel.Font.Bold = [int]0; $sel.TypeText("El resultado obtenido coincide con el resultado esperado."); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("Fallido: "); $sel.Font.Bold = [int]0; $sel.TypeText("El resultado obtenido difiere del resultado esperado."); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("Observacion: "); $sel.Font.Bold = [int]0; $sel.TypeText("El caso requiere atencion del equipo de desarrollo pero no bloquea la funcionalidad."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    # 1.5
    $sel.Style = -3; $sel.TypeText("1.5 Entorno de Pruebas"); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("1.5.1 Hardware"); $sel.TypeParagraph()
    Hacer-Tabla -filas 5 -cols 3 -enc @("Componente","Detalle","Configuracion") -anchos @(120,200,180) -datos $t_hw
    $sel.Style = -4; $sel.TypeText("1.5.2 Software"); $sel.TypeParagraph()
    Hacer-Tabla-CV -datos $t_sw
    $sel.Style = -4; $sel.TypeText("1.5.3 Herramientas de Prueba"); $sel.TypeParagraph()
    Hacer-Tabla -filas 5 -cols 2 -enc @("Herramienta","Proposito") -anchos @(180,320) -datos $t_herramientas
    
    # 1.6
    $sel.Style = -3; $sel.TypeText("1.6 Lista de Chequeo del Ambiente de Pruebas"); $sel.TypeParagraph()
    Hacer-Tabla -filas 13 -cols 3 -enc @("Elemento","Detalle","Configuracion / Estado") -anchos @(120,160,220) -datos $t_chequeo
    
    # 1.7 Casos de prueba
    $sel.Style = -3; $sel.TypeText("1.7 Casos de Prueba"); $sel.TypeParagraph()
    
    # Helper inline para caso - builds CV table from individual params
    function Hacer-Caso {
        param($id,$desc,$pre,$datos,$pasos,$esp,$obt,$estado,$obs)
        $sel.Style = -4; $sel.TypeText("$id - $desc"); $sel.TypeParagraph()
        $t = @("ID del caso",$id), @("Descripcion",$desc), @("Precondiciones",$pre), @("Datos de entrada",$datos), @("Pasos de ejecucion",$pasos), @("Resultado esperado",$esp), @("Resultado obtenido",$obt), @("Estado",$estado), @("Observaciones",$obs)
        Hacer-Tabla-CV -datos $t
    }
    
    $sel.Style = -4; $sel.TypeText("1.7.1 Modulo de Autenticacion"); $sel.TypeParagraph()
    Hacer-Caso "CP-01" "Login con credenciales validas" "Usuario registrado en BD" "email: maira@taskmanager.com, pass: 1234" "1. POST /api/login - 2. Credenciales correctas" "{ success: true, user: { ... } }" "{ success: true, user: { id: 1 } }" "APROBADO" "Datos del usuario incluidos correctamente."
    Hacer-Caso "CP-02" "Login con contrasena incorrecta" "Usuario registrado en BD" "email: maira@taskmanager.com, pass: 0000" "1. POST /api/login - 2. Contrasena incorrecta" '{ success: false, message: "Credenciales incorrectas" }' '{ success: false, message: "Credenciales incorrectas" }' "APROBADO" "Mensaje generico: buena practica de seguridad."
    Hacer-Caso "CP-03" "Login con email no registrado" "Email inexistente" "email: noexiste@test.com, pass: 1234" "1. POST /api/login - 2. Email no registrado" '{ success: false, message: "Credenciales incorrectas" }' '{ success: false, message: "Credenciales incorrectas" }' "APROBADO" "Maneja correctamente usuario inexistente."
    Hacer-Caso "CP-04" "Login con campos vacios" "Sin precondiciones" 'email: "", pass: ""' "1. POST /api/login - 2. Campos vacios" '{ success: false, message: "Credenciales incorrectas" }' '{ success: false, message: "Credenciales incorrectas" }' "APROBADO" "Rechaza credenciales vacias."
    
    $sel.Style = -4; $sel.TypeText("1.7.2 Modulo de Tareas"); $sel.TypeParagraph()
    Hacer-Caso "CP-05" "Listar tareas del usuario" "Usuario con tareas" "userId: 1" "1. GET /api/tareas?userId=1" "Array de tareas" "3 tareas encontradas" "APROBADO" "Listado correcto."
    Hacer-Caso "CP-06" "Crear tarea nueva" "Usuario autenticado" 'titulo: "Preparar exposicion", categoria: "academica"' "1. POST /api/tareas - 2. Datos validos" "{ success: true, task: { ... } }" "{ success: true, task: { id: 4 } }" "APROBADO" "Creada con estado 'pendiente'."
    Hacer-Caso "CP-07" "Validar titulo obligatorio" "Sin precondiciones" 'titulo: ""' "1. POST /api/tareas - 2. Titulo vacio" 'Error: titulo obligatorio' '{ success: false, message: "El titulo es obligatorio" }' "APROBADO" "Validacion implementada."
    Hacer-Caso "CP-08" "Validar titulo solo espacios" "Sin precondiciones" 'titulo: "   "' "1. POST /api/tareas - 2. Solo espacios" 'Error: titulo obligatorio' 'Rechazado con trim()' "APROBADO" "trim() funciona correctamente."
    Hacer-Caso "CP-09" "Editar estado de tarea" "Tarea ID 1 existe" 'estado: "completada"' "1. PUT /api/tareas/1 - 2. Nuevo estado" "{ success: true }" "{ success: true }" "APROBADO" "Actualizacion correcta."
    Hacer-Caso "CP-10" "Eliminar tarea existente" "Tarea ID 3 existe" "id: 3" "1. DELETE /api/tareas/3" "{ success: true }" "{ success: true }" "APROBADO" "Eliminacion correcta."
    Hacer-Caso "CP-11" "Eliminar tarea inexistente" "ID 999 no existe" "id: 999" "1. DELETE /api/tareas/999" '{ success: false, message: "Tarea no encontrada" }' '{ success: false, message: "Tarea no encontrada" }' "APROBADO" "Maneja ID inexistente."
    
    $sel.Style = -4; $sel.TypeText("1.7.3 Modulo de Dashboard"); $sel.TypeParagraph()
    Hacer-Caso "CP-12" "Visualizar dashboard" "Usuario con tareas" "userId: 1" "1. GET /api/dashboard?userId=1" "Objeto con stats" "{ total: 3, pendientes: 1, completadas: 1 }" "APROBADO" "Dashboard refleja estado actual."
    
    # 1.8
    $sel.Style = -3; $sel.TypeText("1.8 Cronograma de Pruebas"); $sel.TypeParagraph()
    Hacer-Tabla -filas 6 -cols 3 -enc @("Actividad","Fecha","Responsable") -anchos @(220,160,120) -datos $t_crono
    
    # 1.9
    $sel.Style = -3; $sel.TypeText("1.9 Riesgos y Contingencias"); $sel.TypeParagraph()
    Hacer-Tabla -filas 5 -cols 4 -enc @("Riesgo","Impacto","Probabilidad","Contingencia") -anchos @(180,70,90,260) -datos $t_riesgos
    
    # 1.10
    $sel.Style = -3; $sel.TypeText("1.10 Conclusiones del Plan de Pruebas"); $sel.TypeParagraph()
    $sel.Style = -1
    $sel.Font.Bold = [int]1; $sel.TypeText("1. "); $sel.Font.Bold = [int]0; $sel.TypeText("Funcionalidad general: El sistema TaskManager supero satisfactoriamente los 12 casos de prueba disenados, alcanzando un 100% de aprobacion."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("2. "); $sel.Font.Bold = [int]0; $sel.TypeText("Modulo de Autenticacion: Todos los casos de prueba (CP-01 al CP-04) fueron aprobados. Buenas practicas de seguridad implementadas."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("3. "); $sel.Font.Bold = [int]0; $sel.TypeText("Modulo de Tareas: Los 7 casos de prueba (CP-05 al CP-11) fueron aprobados. Validaciones de titulo obligatorio implementadas cumpliendo RF-12."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("4. "); $sel.Font.Bold = [int]0; $sel.TypeText("Modulo de Dashboard: Funciona correctamente y refleja en tiempo real el estado de las tareas del usuario."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("5. "); $sel.Font.Bold = [int]0; $sel.TypeText("Calidad del software: El sistema cumple con todos los requisitos funcionales evaluados y se encuentra en condiciones optimas de uso."); $sel.TypeParagraph()
    
    $sel.InsertBreak([int]7) | Out-Null
    
    # ===================================================
    # CAPITULO 2
    # ===================================================
    Write-Host "Capitulo 2..." -ForegroundColor Yellow
    
    $sel.Style = -2; $sel.TypeText("CAPITULO 2: REPORTE DE EJECUCION DE PRUEBAS"); $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.1 Introduccion"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.TypeText("El presente reporte documenta los resultados obtenidos tras la ejecucion del plan de pruebas de software del sistema TaskManager. Este documento constituye la evidencia de producto (EV02) de la actividad de aprendizaje GA9-220501096-AA3, correspondiente al programa de formacion Tecnologo en Analisis y Desarrollo de Software."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.TypeText("El reporte consolida la informacion de todos los casos de prueba ejecutados, incluyendo el estado final de cada uno, las observaciones registradas y las conclusiones generales sobre la calidad del sistema."); $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.2 Objetivos"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Consolidar los resultados de las pruebas aplicadas a los modulos del sistema."); $sel.TypeParagraph()
    $sel.TypeText("- Presentar indicadores cuantitativos (casos disenados, ejecutados, aprobados y fallidos)."); $sel.TypeParagraph()
    $sel.TypeText("- Documentar observaciones y recomendaciones para el equipo de desarrollo."); $sel.TypeParagraph()
    $sel.TypeText("- Mantener la trazabilidad del comportamiento del software."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.3 Encabezado del Reporte"); $sel.TypeParagraph()
    Hacer-Tabla-CV -datos $t_encabezado
    
    $sel.Style = -3; $sel.TypeText("2.4 Resumen de Ejecucion"); $sel.TypeParagraph()
    Hacer-Tabla -filas 7 -cols 2 -enc @("Indicador","Cantidad") -anchos @(250,150) -datos $t_resumen
    
    $sel.Style = -3; $sel.TypeText("2.5 Resultados Detallados por Modulo"); $sel.TypeParagraph()
    
    $anon = @(50,120,100,80,100,70)
    $encM = @("ID","Descripcion","Precondiciones","Resultado Esperado","Resultado Obtenido","Estado")
    
    $sel.Style = -4; $sel.TypeText("2.5.1 Modulo de Autenticacion"); $sel.TypeParagraph()
    Hacer-Tabla -filas 5 -cols 6 -enc $encM -anchos $anon -datos $t_mod_auth
    $sel.Font.Bold = [int]1; $sel.Font.Color = $cVerde; $sel.TypeText("Resultado del modulo: 4/4 APROBADOS"); $sel.TypeParagraph(); $sel.Font.Bold = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("2.5.2 Modulo de Tareas"); $sel.TypeParagraph()
    Hacer-Tabla -filas 8 -cols 6 -enc $encM -anchos $anon -datos $t_mod_tareas
    $sel.Font.Bold = [int]1; $sel.Font.Color = $cVerde; $sel.TypeText("Resultado del modulo: 7/7 APROBADOS"); $sel.TypeParagraph(); $sel.Font.Bold = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("2.5.3 Modulo de Dashboard"); $sel.TypeParagraph()
    Hacer-Tabla -filas 2 -cols 6 -enc $encM -anchos $anon -datos $t_mod_dash
    $sel.Font.Bold = [int]1; $sel.Font.Color = $cVerde; $sel.TypeText("Resultado del modulo: 1/1 APROBADO"); $sel.TypeParagraph(); $sel.Font.Bold = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.6 Tabla Consolidada de Casos de Prueba"); $sel.TypeParagraph()
    Hacer-Tabla -filas 13 -cols 5 -enc @("ID","Descripcion","Resultado Esperado","Resultado Obtenido","Estado") -anchos @(55,140,95,125,70) -datos $t_consolidada
    
    $sel.Style = -3; $sel.TypeText("2.7 Recomendaciones"); $sel.TypeParagraph()
    $sel.Style = -4; $sel.TypeText("2.7.1 Mejora Implementada: Validacion de Titulo Obligatorio"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.TypeText("La observacion identificada inicialmente en el caso CP-07 fue corregida. Se implemento validacion en el backend (server.js, funcion createTask) para:"); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Rechazar tareas con titulo vacio"); $sel.TypeParagraph()
    $sel.TypeText("- Rechazar tareas cuyo titulo contenga solo espacios en blanco (validacion con trim())"); $sel.TypeParagraph()
    $sel.TypeText("- Validar que los valores de categoria y prioridad esten dentro de los rangos permitidos"); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    $sel.Font.Name = "Consolas"; $sel.Font.Size = 9; $sel.Font.Color = $cCodigo; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("function createTask(body) {"); $sel.TypeParagraph()
    $sel.TypeText("  if (!body.titulo || !body.titulo.trim()) {"); $sel.TypeParagraph()
    $sel.TypeText("    return { success: false, message: 'El titulo es obligatorio' };"); $sel.TypeParagraph()
    $sel.TypeText("  }"); $sel.TypeParagraph()
    $sel.TypeText("  // ... resto de la funcion"); $sel.TypeParagraph()
    $sel.TypeText("}"); $sel.TypeParagraph()
    $sel.Font.Name = "Calibri"; $sel.Font.Size = 11; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("2.7.2 Recomendaciones a Futuro"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Implementar un middleware de validacion centralizado."); $sel.TypeParagraph()
    $sel.TypeText("- Agregar pruebas unitarias con Jest para automatizar pruebas en CI/CD."); $sel.TypeParagraph()
    $sel.TypeText("- Migrar de almacenamiento JSON a SQLite para integridad referencial."); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0; $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.8 Conclusiones del Reporte"); $sel.TypeParagraph()
    $sel.Style = -1
    $sel.Font.Bold = [int]1; $sel.TypeText("1. "); $sel.Font.Bold = [int]0; $sel.TypeText("Cumplimiento general: 100% de funcionalidades operando correctamente."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("2. "); $sel.Font.Bold = [int]0; $sel.TypeText("Autenticacion robusta: Responde correctamente a los 4 escenarios evaluados."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("3. "); $sel.Font.Bold = [int]0; $sel.TypeText("Gestion de tareas funcional: CRUD completo funciona en todos los casos."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("4. "); $sel.Font.Bold = [int]0; $sel.TypeText("Dashboard informativo: Estadisticas precisas y en tiempo real."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("5. "); $sel.Font.Bold = [int]0; $sel.TypeText("Calidad del software: Estado optimo para entornos de formacion y pruebas."); $sel.TypeParagraph(); $sel.TypeParagraph()
    $sel.Font.Bold = [int]1; $sel.TypeText("6. "); $sel.Font.Bold = [int]0; $sel.TypeText("Trazabilidad: Documentacion completa del proceso de pruebas."); $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("2.9 Firma del Responsable"); $sel.TypeParagraph()
    Hacer-Tabla-CV -datos $t_firma
    
    $sel.Style = -3; $sel.TypeText("2.10 Referencias"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.ParagraphFormat.LeftIndent = [float]36
    $sel.TypeText("- Componente formativo: 'Las pruebas de software' - SENA"); $sel.TypeParagraph()
    $sel.TypeText("- Plan de pruebas: testing/plan-de-pruebas.md"); $sel.TypeParagraph()
    $sel.TypeText("- Script de pruebas: testing/run-tests.js"); $sel.TypeParagraph()
    $sel.TypeText("- Documentacion del proyecto: TaskManager - Documentacion.md"); $sel.TypeParagraph()
    $sel.TypeText("- Requisitos funcionales: TaskManager - Requisitos.md"); $sel.TypeParagraph()
    $sel.TypeText("- Guia de aprendizaje GA9-220501096-AA3"); $sel.TypeParagraph()
    $sel.TypeText("- Transcripcion de clase del instructor (30 de mayo de 2026)"); $sel.TypeParagraph()
    $sel.ParagraphFormat.LeftIndent = [float]0
    
    $sel.InsertBreak([int]7) | Out-Null
    
    # ===================================================
    # APENDICE
    # ===================================================
    Write-Host "Apendice..." -ForegroundColor Yellow
    
    $sel.Style = -2; $sel.TypeText("APENDICE: GUION PARA LA GRABACION DE VIDEO"); $sel.TypeParagraph()
    $sel.Style = -3; $sel.TypeText("Ejecucion de Pruebas de Software - TaskManager"); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 1 - Introduccion (10 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Mirando a camara o con el rostro en un recuadro."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("Hola, mi nombre es [TU NOMBRE], aprendiz del programa Tecnologo en Analisis y Desarrollo de Software, grupo 3119752. A continuacion voy a presentar la ejecucion de las pruebas de software para el sistema TaskManager."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 2 - Servidor funcionando (15 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Mostrar la pantalla, senalando la Terminal 1 con el mouse."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("Aca tengo el servidor del proyecto TaskManager corriendo en mi equipo local. Esta activo en el puerto 3000, con los modulos de Login, Tareas y Dashboard disponibles."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 3 - Script de pruebas (15 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Cambiar a la Terminal 2 y mostrar el comando preparado."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("En esta terminal tengo el script de pruebas automatizadas. Contiene 12 casos de prueba que cubren los tres modulos funcionales."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 4 - Ejecucion Autenticacion (30 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Presionar Enter y mostrar la ejecucion."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("Comienzan las pruebas de Autenticacion. Probamos con credenciales validas, invalidas, email no registrado y campos vacios. Todo correcto."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 5 - Ejecucion Tareas (40 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Mostrar los resultados del modulo Tareas."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("Modulo de Tareas con 7 casos: listar, crear, validar titulo obligatorio, solo espacios, editar y eliminar. Todos funcionan correctamente."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 6 - Dashboard (10 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Mostrar el resultado del Dashboard."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("Caso 12: Dashboard con estadisticas: 3 tareas, 1 pendiente, 1 en progreso y 1 completada."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -4; $sel.TypeText("Escena 7 - Resumen final (20 segundos)"); $sel.TypeParagraph()
    $sel.Style = -1; $sel.Font.Italic = [int]1; $sel.Font.Color = $cGris; $sel.TypeText("Mostrar el resumen final y luego mirar a camara."); $sel.TypeParagraph(); $sel.Font.Italic = [int]0; $sel.Font.Color = [System.Drawing.Color]::Black; $sel.TypeParagraph()
    $sel.TypeText("12 casos disenados, 12 ejecutados, 12 aprobados, 0 fallidos. 100% de aprobacion. Con esto concluyo la ejecucion. Muchas gracias."); $sel.TypeParagraph(); $sel.TypeParagraph()
    
    $sel.Style = -3; $sel.TypeText("Tips de Produccion"); $sel.TypeParagraph()
    Hacer-Tabla -filas 8 -cols 2 -enc @("Elemento","Recomendacion") -anchos @(150,350) -datos $t_video
    
    # ===================================================
    # PIE DE PAGINA
    # ===================================================
    $section = $doc.Sections.Item(1)
    $footer = $section.Footers.Item(1)
    $footer.Range.Font.Size = 8; $footer.Range.Font.Name = "Calibri"; $footer.Range.Font.Color = $cGris
    $footer.Range.ParagraphFormat.Alignment = [int]1
    $footer.Range.Text = "TaskManager - Sistema de Gestion de Tareas  |  Plan de Pruebas y Reporte de Ejecucion  |  Version 1.0"
    
    # ===================================================
    # GUARDAR
    # ===================================================
    Write-Host "Guardando documento..." -ForegroundColor Yellow
    $doc.SaveAs([string]$OutputPath)
    Write-Host "Documento guardado exitosamente:" -ForegroundColor Green
    Write-Host $OutputPath -ForegroundColor Cyan
    
    $doc.Close(); $word.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($doc) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
    [System.GC]::Collect(); [System.GC]::WaitForPendingFinalizers()
    
    Write-Host "Proceso completado exitosamente." -ForegroundColor Green
}
catch {
    Write-Host "Error en linea $($_.InvocationInfo.ScriptLineNumber): $($_.Exception.Message)" -ForegroundColor Red
    try { if ($word) { $word.Quit() } } catch {}
}




