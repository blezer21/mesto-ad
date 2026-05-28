const getTemplate = () => {
  return document
    .getElementById("card-template")
    .content.querySelector(".card")
    .cloneNode(true);
};

export const createCardElement = (
  data,
  userId,
  { onPreviewPicture, onLikeIcon, onDeleteCard }
) => {
  const cardElement = getTemplate();
  const likeButton = cardElement.querySelector(".card__like-button");
  const deleteButton = cardElement.querySelector(
    ".card__control-button_type_delete"
  );
  const cardImage = cardElement.querySelector(".card__image");
  const likeCount = cardElement.querySelector(".card__like-count");

  // Заполнение данных
  cardImage.src = data.link;
  cardImage.alt = data.name;
  cardElement.querySelector(".card__title").textContent = data.name;

  // Логика лайков
  likeCount.textContent = data.likes.length;
  const isLiked = data.likes.some((user) => user._id === userId);
  if (isLiked) {
    likeButton.classList.add("card__like-button_is-active");
  }

  // Логика удаления (скрываем кнопку, если карточка не наша)
  if (data.owner._id !== userId) {
    deleteButton.remove();
  } else {
    deleteButton.addEventListener("click", () =>
      onDeleteCard(cardElement, data._id)
    );
  }

  // Обработчики
  likeButton.addEventListener("click", () =>
    onLikeIcon(likeButton, data._id, likeCount)
  );
  cardImage.addEventListener("click", () =>
    onPreviewPicture({ name: data.name, link: data.link })
  );

  return cardElement;
};

export const updateLikeStatus = (likeButton, likeCountElement, likesCount) => {
  likeButton.classList.toggle("card__like-button_is-active");
  likeCountElement.textContent = likesCount;
};

export const deleteCard = (cardElement) => {
  cardElement.remove();
};
