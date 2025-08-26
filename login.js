describe('Проверка авторизации', function () {

    it('Форма логина и пароля', function () {
         cy.visit('https://login.qa.studio/');
         cy.get('#mail').type('german@dolnikov.ru')// Ввести правильный логин
         cy.get('#pass').type('qa_one_love1')     //Ввести правильный пароль
         cy.get('#loginButton').click();          //Нажать войти          
         cy.get('#messageHeader').should('be.visible');//Проверяю нужный текст и что он виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Проверяю нужный текст и наличие кнопки крестик

    })
    it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
        cy.get('#forgotEmailButton').click();
        cy.get('#mailForgot').type('german@dolnikov.ru');
        cy.get('#restoreEmailButton').click();
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })
    it('Верный логин и неверный пароль', function () {
      cy.visit('https://login.qa.studio');
        cy.get('#mail').type('german@dolnikov.ru');
        cy.get('#pass').type('iLoveqastudio2');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
      
    })
   it('Верный пароль и неверный логин', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('Maxim@dolnikov.ru');
        cy.get('#pass').type('iLoveqastudio1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
        
    })
    it('Проверка на негативный кейс валидации',function() {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('Germandolnikov.ru');
        cy.get('#pass').type('qa_one_love1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
        
    })
    it('проверку на приведение к строчным буквам в логине',function(){
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('GerMan@Dolnikov.ru');
        cy.get('#pass').type('qa_one_love1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
        
    })
})
        



