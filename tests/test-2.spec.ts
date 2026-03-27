import {test, Browser, Page, expect}from '@playwright/test';


(async () => {
    let browser: Browser;
    let page: Page;

    test.describe('Navegacion en www.freerangertesters.com', () => {

        const secciones = [
            {nombre: 'Cursos', url: '/cursos', tituloEsperado: 'Cursos'},
            {nombre: 'Mentorías', url: '/mentoria-1-1-con-pato', tituloEsperado: 'Mentoría personalizada de avance de carrera para testers de software'},
            {nombre: 'Recursos', url:'/recursos', tituloEsperado: 'Recursos'},
            {nombre: 'Blog', url:'/blog', tituloEsperado: 'Free Range Testers'},
        ];
       
        for (const seccion of secciones){

            test(`Validar redireccion a la seccion " ${seccion.nombre} "`, async ({ page }) => {
               
                await test.step(`Estando yo en la web principal www.freerangetesters.com`, async () => {
                    await page.goto('https://www.freerangetesters.com');
                    await expect(page).toHaveTitle('Free Range Testers');
                });


                await test.step(`Cuando hago click en el enlace de la seccion ${seccion.nombre}`, async () => {
                   await page.locator('#page_header').getByRole('link', {name: seccion.nombre, exact: true}).click();
                   await page.waitForURL(`**${seccion.url}`);
                });


                await test.step(`Soy redirigido a la seccion de titulo "${seccion.tituloEsperado} "`, async () => {
                    await expect(page).toHaveTitle(seccion.tituloEsperado);
                });
            });
        }
    });
    
})();