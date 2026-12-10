$(function () {
    const $cards = $(".news-card");
    const $buttons = $(".read-more");
    const $toggleButtons = $(".toggle-info");

    $(".extra-info, .status-message").stop(true, true).hide();
    // Коли область не розширено, то кнопка перемикач містить текст "Детальніше"
    $toggleButtons.attr("aria-expanded", "false").text("Детальніше");

    // Додаємо ефект вибору картки новин при кліку
    $cards.off(".news").on("click.news", function () {
        $cards.not(this).removeClass("selected");
        $(this).toggleClass("selected");
    });

    // Додаємо ефект наведення на картки новин
    $cards.on("mouseenter.news", function () {
        $(this).addClass("hovered");
    });

    // Видаляємо ефект наведення, коли курсор покидає картку
    $cards.on("mouseleave.news", function () {
        $(this).removeClass("hovered");
    });

    // Блокуємо перехід за заглушкою "#", але не зупиняємо спливання кліку, що підніметься до картки і виділить її
    $buttons.off(".news").on("click.news", function (event) {
        if (this.getAttribute("href") === "#") {
            event.preventDefault();
        }
    });

    $toggleButtons.off(".news").on("click.news", function (event) {
        // Зупиняємо спливання події, щоб клік по кнопці не перемикав виділення картки
        event.stopPropagation();

        const $btn = $(this);
        const $card = $btn.closest(".news-card"); // Піднімаємося угору та отримуємо  поточну картку
        // Отримуємо порібні елементи спускаючись вниз з картки
        const $currentExtra = $card.find(".extra-info");
        const $currentMessage = $card.find(".status-message");

        // Очищаємо чергу анімацій і плавно перемикаємо видимість
        $currentExtra.stop(true, true).fadeToggle(300, function () {
            const isVisible = $(this).is(":visible");

            $btn.attr("aria-expanded", String(isVisible)).text(
                isVisible ? "Менше" : "Детальніше",
            );

            $currentMessage.stop(true, true);
            if (isVisible) {
                $currentMessage
                    .text("Деталі:")
                    .fadeIn(250)
                    .delay(800)
                    .fadeOut(350);
            } else {
                $currentMessage.hide();
            }
        });
    });
});
