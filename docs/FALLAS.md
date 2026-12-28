# Fallas encontradas

Cada falla: cómo reproducirla, causa, arreglo y prueba automática que la cubre.

| # | Etapa | Falla | Causa | Arreglo | Prueba |
|---|---|---|---|---|---|
| 1 | 2 | La flecha → de la solución saltaba dos pasos en la etapa 2 | El manejador de teclado de la etapa 1 (desk0.js) actuaba en toda etapa distinta de 0 | Solo actúa en la etapa 1 | stage02-ui: «la solución… avanza con las flechas» |
| 2 | 2 | Un Incoterm equivocado también hacía perder el lugar aunque el lugar fuera el correcto (doble castigo) | El lugar se calificaba contra la regla escogida | El lugar se califica contra la regla correcta | stage02-ui: práctica con un error = 90 |
| 3 | 2 | El correo del comprador decía «Inc..» y fechas ISO (2027-01-25) | Texto armado sin quitar el punto final y sin formato de fecha | Se quita el punto y se usa el formato de fecha del juego | stage02-ui: inducción |
| 4 | 2 | La pantalla de resultado y la guía se caían | El kit leía los nombres de regla con otro formato | Formato único {regla:[en,es]} en el kit | stage02-ui: práctica y guía |
