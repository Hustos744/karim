import tkinter as tk
from tkinter import ttk, filedialog, messagebox
from ftplib import FTP, error_perm
import os


def connect_ftp():
    global ftp
    try:
        ftp = FTP(server_entry.get())
        ftp.login(user_entry.get(), pass_entry.get())
        refresh_files()
        messagebox.showinfo("Успішне підключення", f"Підключено до {server_entry.get()}")
    except Exception as e:
        messagebox.showerror("Помилка", f"Не вдалося підключитися: {e}")


def refresh_files():
    tree.delete(*tree.get_children())
    list_files("/")


def list_files(path):
    try:
        for name, meta in ftp.mlsd(path):
            item_path = f"{path}/{name}" if path != "/" else f"/{name}"
            item_id = tree.insert("", "end", text=name, values=(item_path,))
            if meta["type"] == "dir":
                list_files(item_path)
    except error_perm:
        pass


def download_file(event):
    item = tree.focus()
    if not item:
        return
    remote_path = tree.item(item, "values")[0]
    local_path = filedialog.asksaveasfilename(initialfile=os.path.basename(remote_path))
    if local_path:
        with open(local_path, "wb") as f:
            ftp.retrbinary(f"RETR {remote_path}", f.write)
        messagebox.showinfo("Файл завантажено", f"{remote_path} -> {local_path}")


def upload_file():
    local_path = filedialog.askopenfilename()
    if local_path:
        remote_path = f"/{os.path.basename(local_path)}"
        with open(local_path, "rb") as f:
            ftp.storbinary(f"STOR {remote_path}", f)
        refresh_files()
        messagebox.showinfo("Файл завантажено", f"{local_path} -> {remote_path}")


def delete_file():
    item = tree.focus()
    if not item:
        return
    remote_path = tree.item(item, "values")[0]

    confirm = messagebox.askyesno("Підтвердження", f"Ви впевнені, що хочете видалити {remote_path}?")
    if not confirm:
        return

    try:
        ftp.delete(remote_path)
        messagebox.showinfo("Файл видалено", f"{remote_path} успішно видалено.")
    except error_perm:
        try:
            delete_directory(remote_path)
            messagebox.showinfo("Папка видалена", f"Папка {remote_path} успішно видалена.")
        except Exception as e:
            messagebox.showerror("Помилка", f"Не вдалося видалити {remote_path}: {e}")

    refresh_files()


def delete_directory(path):
    """Рекурсивне видалення папки"""
    for name, meta in ftp.mlsd(path):
        item_path = f"{path}/{name}"
        if meta["type"] == "dir":
            delete_directory(item_path)
        else:
            ftp.delete(item_path)
    ftp.rmd(path)


# GUI
root = tk.Tk()
root.title("FTP Клієнт")
root.geometry("500x450")
root.configure(bg="#f0f0f0")

# Стилізація
style = ttk.Style()
style.configure("TButton", font=("Arial", 10), padding=5)
style.configure("TLabel", font=("Arial", 10))
style.configure("Treeview", font=("Arial", 10))
style.configure("Treeview.Heading", font=("Arial", 10, "bold"))

# Фрейм для підключення
frame_top = ttk.Frame(root, padding=10)
frame_top.pack(fill="x")

ttk.Label(frame_top, text="FTP Сервер:").grid(row=0, column=0, padx=5, pady=5, sticky="w")
server_entry = ttk.Entry(frame_top, width=30)
server_entry.grid(row=0, column=1, padx=5, pady=5)

ttk.Label(frame_top, text="Логін:").grid(row=1, column=0, padx=5, pady=5, sticky="w")
user_entry = ttk.Entry(frame_top, width=30)
user_entry.grid(row=1, column=1, padx=5, pady=5)

ttk.Label(frame_top, text="Пароль:").grid(row=2, column=0, padx=5, pady=5, sticky="w")
pass_entry = ttk.Entry(frame_top, width=30, show="*")
pass_entry.grid(row=2, column=1, padx=5, pady=5)

ttk.Button(frame_top, text="Підключитися", command=connect_ftp).grid(row=3, columnspan=2, pady=10)

# Фрейм для списку файлів
frame_tree = ttk.Frame(root, padding=5)
frame_tree.pack(expand=True, fill="both")

# Список файлів
tree = ttk.Treeview(frame_tree, columns=("Path",), show="tree")
tree.heading("#0", text="Файли та папки", anchor="w")
tree.column("#0", width=300)

# Додавання скролбару
scrollbar = ttk.Scrollbar(frame_tree, orient="vertical", command=tree.yview)
tree.configure(yscroll=scrollbar.set)
tree.pack(side="left", expand=True, fill="both")
scrollbar.pack(side="right", fill="y")

tree.bind("<Double-1>", download_file)

# Фрейм для кнопок
frame_buttons = ttk.Frame(root, padding=10)
frame_buttons.pack(fill="x")

ttk.Button(frame_buttons, text="Оновити", command=refresh_files).pack(side="left", padx=5)
ttk.Button(frame_buttons, text="Завантажити", command=upload_file).pack(side="left", padx=5)
ttk.Button(frame_buttons, text="Видалити", command=delete_file).pack(side="right", padx=5)

root.mainloop()