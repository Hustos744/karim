from ftplib import FTP, error_perm


def list_files(ftp, path=""):
    try:
        try:
            items = list(ftp.mlsd(path))
        except error_perm:
            items = ftp.nlst(path)

        for item in items:
            if isinstance(item, tuple):
                item_name, metadata = item
            else:
                item_name = item
                metadata = None

            if item_name in (".", ".."):
                continue

            item_path = f"{path}/{item_name}" if path else item_name

            try:
                if metadata and metadata.get("type") == "dir":
                    print(f"📂 {item_path}/")
                    list_files(ftp, item_path)
                else:
                    ftp.cwd(item_path)
                    print(f"📂{item_path}/")
                    list_files(ftp, item_path)
                    ftp.cwd("..")
            except error_perm:
                print(f"📄 {item_path}")
    except Exception as e:
        print(f"Помилка отримання списку файлів ({path}): {e}")


def download_file(ftp):
    remote_file = input("Введіть шлях до файлу на сервері: ")
    local_file = input("Введіть назву файлу для збереження локально: ")
    try:
        with open(local_file, "wb") as f:
            ftp.retrbinary(f"RETR {remote_file}", f.write)
        print(f"Файл {remote_file} завантажено у {local_file}")
    except Exception as e:
        print("Помилка завантаження:", e)


def upload_file(ftp):
    local_file = input("Введіть шлях до локального файлу: ")
    remote_file = input("Введіть назву файлу на сервері: ")
    try:
        with open(local_file, "rb") as f:
            ftp.storbinary(f"STOR {remote_file}", f)
        print(f"Файл {local_file} завантажено на сервер як {remote_file}")
    except Exception as e:
        print("Помилка вивантаження:", e)


def main():
    FTP_HOST = input("Введіть адресу FTP-сервера: ")
    FTP_USER = input("Введіть ім'я користувача: ")
    FTP_PASS = input("Введіть пароль: ")

    try:
        ftp = FTP(FTP_HOST)
        ftp.login(FTP_USER, FTP_PASS)
        print(f"Підключено до {FTP_HOST}")
    except Exception as e:
        print("Помилка підключення:", e)
        return

    while True:
        print("\nОберіть дію:")
        print("1 - Вивести список файлів (з вкладеними папками)")
        print("2 - Завантажити файл із сервера")
        print("3 - Завантажити файл на сервер")
        print("4 - Вийти")

        choice = input("Введіть номер дії: ")

        if choice == "1":
            print("\nСтруктура файлів на сервері:")
            list_files(ftp)
        elif choice == "2":
            download_file(ftp)
        elif choice == "3":
            upload_file(ftp)
        elif choice == "4":
            print("Завершення роботи.")
            ftp.quit()
            break
        else:
            print("Невірний вибір, спробуйте ще раз.")


if __name__ == "__main__":
    main()
