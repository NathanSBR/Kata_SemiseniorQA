@api
Feature: Gestion de contactos por API
  Como usuario autenticado
  Quiero administrar contactos desde la API
  Para validar el ciclo CRUD del backend

  @positive @regression
  Scenario: Crear, consultar, actualizar y eliminar un contacto
    Given existe un usuario registrado via API
    When creo un contacto via API
    Then el contacto queda disponible en la lista via API
    When actualizo el contacto via API
    Then puedo consultar el contacto actualizado via API
    When elimino el contacto via API
    Then el contacto ya no aparece en la lista via API

  @negative @regression
  Scenario: Rechazar consulta de contactos sin autenticacion
    When consulto los contactos via API sin token
    Then la API rechaza la consulta por falta de autenticacion
