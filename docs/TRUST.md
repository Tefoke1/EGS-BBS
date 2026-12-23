# How EGS-BBS works / Как устроена EGS-BBS

## English

EGS-BBS runs locally on Windows. Electron 45.3.3 hosts the editor, three.js r170 renders ships and bundled Python 3.13 with UnityPy reads assets from the installed game. Models and textures are cached on the PC. The editor reads native `.epb` files, saves personal blueprints and exports STL, 3MF, OBJ, PNG or MP4. Editing a Workshop subscription creates a working copy.

The editor talks to a local service on `127.0.0.1`. Its renderer uses context isolation and a sandbox. The desktop bridge opens the folder picker, saves an EPB to a user-selected location and releases temporary import memory. Regular editing stays on the PC.

### Verify a download

Download the installer or portable ZIP and `SHA256SUMS.txt` from [the same release](https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.11.2). Run the matching PowerShell command in your download folder. Compare the entire hash for that filename.

```powershell
Get-FileHash .\EGS-BBS-0.11.2-setup.exe -Algorithm SHA256
Get-FileHash .\EGS-BBS-0.11.2-windows-x64.zip -Algorithm SHA256
```

The EXEs have no Windows Authenticode signature. For in-app updates both editions verify the Ed25519 signature on release metadata with the built-in public key, then check the package size and SHA-256. A release listing alone cannot authorize installation. GitHub checks at startup and automatic downloads can be turned off. For the old 0.11.0 ZIP, extract the new archive into an empty writable folder once.

## Русский

EGS-BBS работает локально в Windows. Интерфейс построен на Electron 45.3.3, корабли отображаются через three.js r170. Встроенный Python 3.13 с UnityPy читает ресурсы установленной игры и сохраняет модели и текстуры в кэше на ПК. Редактор открывает игровые `.epb`, сохраняет личные чертежи и экспортирует STL, 3MF, OBJ, PNG и MP4. Правки подписок Workshop вносятся в рабочую копию.

Редактор связывается с локальной службой по адресу `127.0.0.1`. Включены изоляция контекста и песочница. Настольный интерфейс предоставляет выбор папки, сохранение EPB по указанному пользователем пути и освобождение временной памяти после импорта. Обычное редактирование выполняется на ПК.

### Проверка файла

Скачайте установщик или переносной ZIP и `SHA256SUMS.txt` из [одного выпуска](https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.11.2). В папке загрузки выполните команду PowerShell для своего файла. Сравните весь хеш со строкой для этого имени.

```powershell
Get-FileHash .\EGS-BBS-0.11.2-setup.exe -Algorithm SHA256
Get-FileHash .\EGS-BBS-0.11.2-windows-x64.zip -Algorithm SHA256
```

У EXE нет подписи Windows Authenticode. Обе версии редактора проверяют подпись Ed25519 списка обновлений встроенным открытым ключом, затем сверяют размер и SHA-256 пакета. Для установки одной записи в GitHub Releases недостаточно. Проверку GitHub при запуске и автозагрузку можно отключить. Для перехода со старого ZIP 0.11.0 один раз распакуйте новый архив в пустую папку с правами записи.
