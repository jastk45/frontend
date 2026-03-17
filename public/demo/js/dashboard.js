/**
 * dashboard.js
 * Renderiza los modulos en el grid y maneja eventos.
 */
$(document).ready(function () {
    var $grid = $("#modules-grid");

    // Generar tarjetas desde la lista de nombres
    $.each(MODULE_NAMES, function (_, name) {
        var icon = getModuleIcon(name);
        var html =
            '<div class="col-6 col-sm-4 col-md-3 col-lg-2">' +
                '<div class="module-card" data-module="' + name + '">' +
                    '<div class="module-icon">' +
                        '<i class="fas ' + icon + '"></i>' +
                    '</div>' +
                    '<div class="module-name">' + name + '</div>' +
                '</div>' +
            '</div>';
        $grid.append(html);
    });

    // Delegated click
    $grid.on("click", ".module-card", function () {
        var mod = $(this).data("module");
        alert("Módulo: " + mod);
    });
});
