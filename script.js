$(document).ready(function () {
    $('#form-tarefa').submit(function (e) {
        e.preventDefault();

        const nomeTarefa = $('#tarefa').val();

        if (nomeTarefa.trim() !=='') {
            $('#lista-tarefas').append('<li>' + nomeTarefa + '</li>');
            $('#tarefa').val('');
        }

    })

    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('riscado');
    });
});