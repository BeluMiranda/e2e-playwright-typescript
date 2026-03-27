import { test, Browser, Page, expect } from '@playwright/test';
import { text } from 'node:stream/consumers';

(async () => {
    let browser: Browser;
    let page: Page;
    let textoAEscribir: string = 'Hola, estoy aprendiendo Playwright con Free Range Testers';

    test.describe('Acciones en el Automation', () => {
        test('Click en Boton ID Dinamico', async ({ page }) => {

            await test.step('Dado que navego al sandbox de automation de free range testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            });

            await test.step('Puedo hacer click en el boton con ID dinamico', async () => {
                const botonIDDinamico = page.getByRole('button', { name: 'Hacé click para generar un ID dinámico y mostrar el elemento oculto' });
                await botonIDDinamico.click();
                //await botonIDDinamico.dblclick();
                //await botonIDDinamico.click({button: 'right'});
                //await botonIDDinamico.click({modifiers: ['Shift']});
                //await botonIDDinamico.hover();
                await expect(page.getByText('OMG, aparezco después de 3 segundos de haber hecho click en el botón 👻.')).toBeVisible();
            })

        });

        test('Lleno un campo de texto en Automation Sandbox', async ({ page }) => {
            await test.step('Dado que navego al sandbox de automation de free range testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            });

            await test.step('Puedo ingresar texto en el campo Un Aburrido Test', async () => {
                //await page.getByPlaceholder('Ingresá texto').fill('Hola, estoy aprendiendo Playwright con Free Range Testers');
                await expect(page.getByPlaceholder('Ingresá texto'), 'No esta editable').toBeEditable();
                await page.getByPlaceholder('Ingresá texto').fill(textoAEscribir);
                await expect(page.getByPlaceholder('Ingresá texto')).toHaveValue(textoAEscribir);
            })
        })
        test('Puedo seleccionar checboxes', async ({ page }) => {
            await test.step('Dado que navego al sandbox de automation de free range testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            });
            await test.step('Puedo seleccionar el checkbox para Pasta', async () => {
                await page.getByRole('checkbox', { name: 'Pasta' }).check();
                await expect(page.getByRole('checkbox', { name: 'Pasta' }), 'El checkbox para Pasta debería estar seleccionado').toBeChecked();
            })

            await test.step('Puedo desseleccionar el checkbox para Pasta', async () => {
                await page.getByRole('checkbox', { name: 'Pasta' }).uncheck();
                await expect(page.getByRole('checkbox', { name: 'Pasta' })).not.toBeChecked();
            })


        })

        test('Puedo seleccionar Radio buttons', async ({ page }) => {
            await test.step('Dado que navego al sandbox de automation de free range testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            });

            await test.step('Puedo seleccionar el radio button para No', async () => {
                await page.getByRole('radio', { name: 'No' }).check();
                await expect(page.getByRole('radio', { name: 'No' }), 'El radio button No debería estar seleccionado').toBeChecked();
            })

        })

        test('Puedo seleccionar un item del Dropdown', async ({ page }) => {
            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Puedo seleccionar un deporte del dropdown', async () => {
                await page.getByLabel('Dropdown').selectOption('Fútbol');

            })


        })

        test('Los items del dropdown son los esperados', async ({ page }) => {
            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Valido que la lista del dropdown contiene los deportes esperados', async () => {
                const deportes: string[] = ['Fútbol', 'Tenis', 'Basketball'];

                for (let deporte of deportes) {
                    const elemento = await page.$(`select#formBasicSelect > option:has-text("${deporte}")`);

                    if (elemento) {
                        console.log(`Opcion '${deporte}' presente en la lista`);
                    }
                    else {
                        throw new Error(`Opcion '${deporte}' no encontrada en la lista`);
                    }
                }
            })
        })



        test('Valido la columna nombres de la tabla estatica', async ({ page }) => {
            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Puedo validar los elementos para la columna Nombre de la tabla estatica', async () => {
                const valoresColumnaNombres = await page.$$eval('h2:has-text("Tabla Estática") + table tbody tr td:nth-child(2)', elements => elements.map(el => el.textContent));

                const nombreEsperados: string[] = ['Messi', 'Ronaldo', 'Mbappe'];
                expect(valoresColumnaNombres).toEqual(nombreEsperados); //este assertion no contiene espera.
            })
        })



        test.only('Valido la segunda columna de la tabla dinamica, que sus valores cambian', async ({ page }) => {

            
            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.info().attach('screenshot',{
                body: await page.screenshot(),
                contentType:'image/png',
            })
            await test.step('Valido que los valores cambiaron al hacer un reload a la web', async () => {
                const valoresTablaDinamica = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(el => el.textContent));
                console.log(valoresTablaDinamica);
                await page.reload();

                const valoresTablaDinamicaReLoad = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(el => el.textContent));
                console.log(valoresTablaDinamicaReLoad);

                await test.info().attach('screenshot',{
                body: await page.screenshot(),
                contentType:'image/png',
            })
                expect(valoresTablaDinamica).not.toEqual(valoresTablaDinamicaReLoad); //este assertion no contiene espera.
            })
        })


        test('Puedo seleccionar un item del Dropdown dias de la semana', async ({ page }) => {
            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Puedo seleccionar el dia de la semana: ', async () => {
                await page.getByRole('button', { name: 'Día de la semana' }).click();
                await page.getByRole('link', { name: 'Miércoles' }).click();
            })


        })

        test('Puedo subir archivos a automation sandbox', async ({ page }) => {
            //test.fixme();

            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Agrego archivos para ser subidos', async () => {
                await page.getByLabel('upload fila').setInputFiles(['pathAlArchivo.pdf', 'pathotro.pdf']);
                await page.getByLabel('upload fila').setInputFiles([]);
            })

            await test.step('Agrego archivo arrastrando tipo drug an drop', async () => {
                await page.getByLabel('dragFrom').dragTo(page.getByTestId('dragTo'));
            })

        })

        test('Valido que todos los elementos de los checkboxes son los correctos', async ({ page, browserName }) => {
            //test.skip(browserName === 'chromium', 'Este test no funciona en chrome');

            test.info().annotations.push({
                type: 'User story 32132',
                description:'El usuario puede, etc..'
            })

            await test.step('Dado que navego al sandobx de automation de free ranger testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Valido que los elementos de los checkboxes son los correctos', async () => {
                await expect.soft(page.getByText('Pizza 🍕'), 'No se encontro el elemento pizza').toBeVisible();
                await expect.soft(page.getByText('Hamburguesa 🍔')).toBeVisible();
                await expect.soft(page.getByText('Pasta 🍝')).toBeVisible();
                await expect.soft(page.getByText('Helado 🍧')).toBeVisible();
                await expect.soft(page.getByText('Torta 🍰')).toBeVisible();
            })
        })

        test.skip('Validando dentro de un popup', async ({ page }) => {

            await test.step('Dado que navegato al sandwox', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Cuando hago click en el boton popup', async () => {
                await page.getByRole('button', { name: 'Mostrar popup' }).click();
            })

            await test.step('Puedo validar un elemento dentro del popup', async () => {
                await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
                await page.getByRole('button', { name: 'Cerrar' }).click();
            })

        })


    })

})();