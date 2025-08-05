import tkinter as tk
from tkinter import filedialog
from PIL import Image, ImageTk
import os

# 📁 Шляхи до папок
INPUT_DIR = "images/input"
OUTPUT_DIR = "images/output"

# 🔗 Відповідність вхідного зображення до обробленого
MATCHED_IMAGES = {
    "photo1.png": "response1.png",  # БПЛА
    "photo2.png": "response2.png",  # Автомобіль
    "photo3.png": "response3.png",  # Жива сила
}

class FakeNeuralApp:
    def __init__(self, root):
        self.root = root
        self.root.title("🧠 Нейромережа для розпізнавання об'єктів")
        self.root.geometry("900x700")
        self.root.resizable(False, False)

        # Заголовок
        self.title_label = tk.Label(root, text="🔍 Визначення об'єктів", font=("Arial", 20, "bold"))
        self.title_label.pack(pady=10)

        # Кнопка завантаження
        self.load_btn = tk.Button(root, text="Завантажити зображення", command=self.process_image, font=("Arial", 14))
        self.load_btn.pack(pady=10)

        # Canvas для показу фото
        self.canvas = tk.Canvas(root, width=800, height=550, bg='black')
        self.canvas.pack(pady=10)

        # Статус
        self.status_label = tk.Label(root, text="", font=("Arial", 12))
        self.status_label.pack()

    def process_image(self):
        # Діалог вибору файлу
        filepath = filedialog.askopenfilename(initialdir=INPUT_DIR, filetypes=[("Image files", "*.png;*.jpg;*.jpeg")])
        if not filepath:
            return

        filename = os.path.basename(filepath)
        matched_name = MATCHED_IMAGES.get(filename)

        if matched_name:
            output_path = os.path.join(OUTPUT_DIR, matched_name)
            if os.path.exists(output_path):
                # Завантаження результату
                img = Image.open(output_path).resize((800, 550))
                self.tk_img = ImageTk.PhotoImage(img)
                self.canvas.create_image(0, 0, anchor=tk.NW, image=self.tk_img)
                self.status_label.config(text=f"✅ Об'єкт розпізнано ({filename})", fg="green")
            else:
                self.status_label.config(text=f"⚠ Оброблене зображення не знайдено: {matched_name}", fg="orange")
                self.canvas.delete("all")
        else:
            self.status_label.config(text="❌ Об'єкт не розпізнано. Завантажено невідоме фото.", fg="red")
            self.canvas.delete("all")

if __name__ == "__main__":
    os.makedirs(INPUT_DIR, exist_ok=True)
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    root = tk.Tk()
    app = FakeNeuralApp(root)
    root.mainloop()
