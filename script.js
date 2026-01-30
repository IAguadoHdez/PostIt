$(document).ready(function () {
  // Creación de array de colores = ["yellow", "blue", "green", "pink"];

  const colors = ["yellow", "blue", "green", "pink"];

  // Evento para crear postit
  $("#btnCreate").click(function () {
    createPostIt();
  });

  // Función para crear el postit

  function createPostIt() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    let postit = $(`
    <div class="postit ${randomColor}" data-state="pending">
      <div class="postit-header">
        <input type="text" class="postit-title" placeholder="Título" value="Nuevo Post-it"/>
        <div>
        <span class="toggle">-</span>
        <span class="delete">X</span>
        </div>
      </div>
      <div class="postit-content" contenteditable="true">
        Escribe aquí...
      </div>
    </div>
  `);

    postit.draggable({
      revert: "invalid",
      containment: ".board",
      cancel: ".postit-content, .postit-title",
    });

    $("#pending").append(postit);
    postit.hide().fadeIn();
    updateContador();
  }

  // Droppable
  $("#pending, #process, #done").droppable({
    accept: ".postit",
    drop: function (event, ui) {
      let postit = ui.draggable;
      let estadoActual = postit.attr("data-state");
      let estadoObjetivo = $(this).attr("id");

      if (!esValido(estadoActual, estadoObjetivo)) return;

      postit.attr("data-state", estadoObjetivo);
      postit.appendTo($(this));
      postit.css({ top: 0, left: 0 });
      updateContador();
    },
  });

  // Función para validar el drop
  function esValido(desde, hasta) {
    if (desde === "pending" && hasta === "process") return true;
    if (desde === "process" && hasta === "done") return true;

    return false;
  }

  // Funcion para actualizar el contador
  function updateContador() {
    $(".container").each(function () {
      let count = $(this).children(".postit").length;
      $(this).find(".count").text(count);
    });
  }
  // ELIMINAR POSTIT
  $(document).on("click", ".delete", function () {
    let postit = $(this).closest(".postit");

    $("#confirmDelete").dialog({
      modal: true,
      buttons: {
        Eliminar: function () {
          postit.remove();
          updateContador();
          $(this).dialog("close");
        },
        Cancelar: function () {
          $(this).dialog("close");
        },
      },
    });
  });

  // MINIMIZAR POSTIT
  $(document).on("click", ".toggle", function () {
    let postit = $(this).closest(".postit");
    let content = postit.find(".postit-content");

    if (postit.hasClass("minimized")) {
      content.slideDown();
      postit.removeClass("minimized");
    } else {
      content.slideUp();
      postit.addClass("minimized");
    }
  });
});
