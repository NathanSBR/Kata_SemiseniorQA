@ui
Feature: Gestion de contactos desde la interfaz
  Como usuario de Contact List App
  Quiero iniciar sesion y administrar mis contactos
  Para validar los flujos criticos de la aplicacion web

  Background:
    Given existe un usuario registrado via API

  @positive @regression
  Scenario: Login, creacion, consulta, edicion y eliminacion de contacto
    Given que estoy en la pagina de login
    When inicio sesion en la UI con el usuario registrado
    Then veo la lista de contactos
    When creo un contacto desde la UI
    Then el contacto se muestra en la lista
    When abro el detalle del contacto
    Then veo la informacion del contacto
    When edito el contacto desde la UI
    Then veo la informacion actualizada del contacto
    When elimino el contacto desde la UI
    Then el contacto no se muestra en la lista
