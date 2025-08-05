import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2, preprocess_input
from tensorflow.keras.models import Model, load_model
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.preprocessing import image
import numpy as np
import os
import tkinter as tk
from tkinter import filedialog, Label, Button
from PIL import Image, ImageTk

# Константи
IMG_SIZE = 224
NUM_CLASSES = 5
CLASS_NAMES = ['Танк', 'БТР', 'Артилерія', 'Гелікоптер', 'Вантажівка']
MODEL_PATH = "military_model.h5"

# ==================== Модель =======================
def build_model():
    base_model = MobileNetV2(weights="imagenet", include_top=False, input_shape=(IMG_SIZE, IMG_SIZE, 3))
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.5)(x)
    predictions = Dense(NUM_CLASSES, activation="softmax")(x)
    model = Model(inputs=base_model.input, outputs=predictions)

    for layer in base_model.layers:
        layer.trainable = False

    model.compile(optimizer=Adam(), loss='categorical_crossentropy', metrics=['accuracy'])
    return model

# ==================== Генерація даних =======================
def generate_dummy_data(samples=200):
    x = np.random.rand(samples, IMG_SIZE, IMG_SIZE, 3).astype(np.float32)
    y = tf.keras.utils.to_categorical(np.random.randint(0, NUM_CLASSES, samples), NUM_CLASSES)
    return x, y

# ==================== Навчання моделі =======================
def train_and_save_model():
    if os.path.exists(MODEL_PATH):
        print("✅ Модель вже існує.")
        return
    print("🚀 Навчання моделі...")
    model = build_model()
    x_train, y_train = generate_dummy_data()
    x_val, y_val = generate_dummy_data(50)
    model.fit(x_train, y_train, validation_data=(x_val, y_val), epochs=2, batch_size=16)
    model.save(MODEL_PATH)
    print("✅ Модель збережено:", MODEL_PATH)

# ==================== Передбачення =======================
def predict_image(img_path):
    model = load_model(MODEL_PATH)
    img = image.load_img(img_path, target_size=(IMG_SIZE, IMG_SIZE))
    img_array = image.img_to_array(img)
    img_array = preprocess_input(img_array)
    img_array = np.expand_dims(img_array, axis=0)

    preds = model.predict(img_array)
    class_idx = np.argmax(preds)
    confidence = preds[0][class_idx]
    return CLASS_NAMES[class_idx], confidence

# ==================== Графічний інтерфейс =======================
def launch_gui():
    def choose_image():
        file_path = filedialog.askopenfilename()
        if not file_path:
            return
        img = Image.open(file_path).resize((300, 300))
        photo = ImageTk.PhotoImage(img)
        image_label.config(image=photo)
        image_label.image = photo

        label_result.config(text="🔍 Аналіз...")
        root.update_idletasks()
        label, conf = predict_image(file_path)
        label_result.config(text=f"✅ Об'єкт: {label} ({conf*100:.2f}%)")

    root = tk.Tk()
    root.title("Розпізнавання військових об'єктів")
    root.geometry("400x500")

    Button(root, text="📷 Завантажити зображення", command=choose_image, font=("Arial", 14)).pack(pady=20)
    image_label = Label(root)
    image_label.pack()

    label_result = Label(root, text="", font=("Arial", 16))
    label_result.pack(pady=20)

    root.mainloop()

# ==================== Запуск =======================
if __name__ == "__main__":
    train_and_save_model()
    launch_gui()
