# Backend de login con angular 


## herramientas utlizadas
 - Node.js v22.19.0
 - express js
 - integracion con google register y loggin
 - sequelize con sqlServer 
 - uso de midlewares para rutas
 - secret key con .env


## estructura
- app.js -> entrada de la app para ejecucion
- server.js -> encargado de construir y preparar la ejecucion
- database -> encargado de todas las configuracion y modelos para la funcionalidad de conexion
- midlewares -> interceptores encargados desde validacion de parametros a intervencion antes de retorno de solicitudes http
- models -> estructura de datos para sequelize
-  functions -> funciones especificas que pueden ser invocadas
-  utils -> funciones de utilidad disponibles en toda la app
-  routes -> todas las rutas disponibles en la API
   
## estrctura basica de sql para demo


 ![alt text](image.png)



 ## objetivo

 Backen de demo de un login con angular y node con integracion con login e inicio de session de Google, mantiene jwt pirncipat y jwt para refrescar el anterior en caso de expiracion siendo su tope limite 30 minutos, utiliza argon2 para encriptar contraseñas ingresadas y mantiene el googleID para usuarios en google donde el login solo sera permitio al consultar los servicio de google integrados en esta demo 


## variables de entorno

 - PORT-> numero de puerto en la cual se levantara la app
 - SQLD-> nombre de base de datos
 - SQLU-> usuario para conexion a base de dato
 - SQLP-> password para conexion a base de dato 
 - SQLI->  nombre servidores para conexion a base de datos
 - SQLPORT-> puerto de base de datos
 - SECRET_KEY_TOKEN->  secreto para el jwt principal
 - SECRET_KEY_REFRESH_TOKEN= secreto para el jwt de refresco
 - GOOGLE_CLIENT_ID-> para integracion con google, se debe generar desde google
 - GOOGLE_SECRET_ID-> para integracion con google, se debe generar desde google
 - GOOGLE_APPLICATION_CREDENTIALS->para integracion con google, se debe generar desde google una aplicacion para obtener la credencial


 ## ejecucion

   ### Nota: para ejecutar se requiere instalacion de Node en el S.O


  1. ejecutar npm install para descargar dependencias
  2. completar datos en .env para poder levantar y conectar integracion y base de datos
  3. ejecutar node app.js || nodemon app.js



