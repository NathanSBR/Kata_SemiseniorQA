@api
Feature: Gestion de usuarios por API
  Como automatizador QA
  Quiero validar los servicios de usuarios
  Para asegurar el acceso autenticado a Contact List App

  @positive @regression
  Scenario: Crear usuario nuevo y consultar su perfil
    Given que tengo datos validos para un usuario nuevo
    When creo el usuario via API
    Then la creacion de usuario responde exitosamente
    And puedo consultar el perfil del usuario autenticado

  @positive @regression
  Scenario: Iniciar y cerrar sesion de un usuario existente
    Given existe un usuario registrado via API
    When inicio sesion via API con sus credenciales
    Then recibo un token de autenticacion valido
    And cierro sesion via API correctamente
