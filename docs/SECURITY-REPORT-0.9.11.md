# EGS-BBS 0.9.11 · Windows x64

2026-12-07 · Empyrion 1.20.1 (build 5232)

| File | SHA-256 | VirusTotal |
|---|---|---|
| EGS-BBS-0.9.11-windows-x64.zip | `a48817a6d8cc27f52906dc150b2cd4cbc87ed770330a28c5acbc941cf7727867` | [Archive lookup](https://www.virustotal.com/gui/file/a48817a6d8cc27f52906dc150b2cd4cbc87ed770330a28c5acbc941cf7727867) |
| EGS-BBS.exe | `33e80b9add581d6b81415461384ab435c899616c11577140efd51c646b0b6893` | [Executable lookup](https://www.virustotal.com/gui/file/33e80b9add581d6b81415461384ab435c899616c11577140efd51c646b0b6893) |

## English

209 automated tests passed. The Windows package completed first-run setup with two clean profiles using locally installed game files.

| Installation | Setup | Scenario choices | Local EPB export |
|---|---:|---|---|
| Empyrion, isolated Steam library without Workshop | 30.4 s | Empyrion | Vanilla |
| Empyrion with Reforged Eden 2, automatic Steam detection | 49.4 s | Empyrion and RE2 | Reforged Eden 2 |

Both profiles opened the same 943-block Thanatos blueprint. On re-reading both exports, the block coordinates and packed block data matched the original. The editor displayed thrust for all six directions. Desktop checks also covered first-person building, rotation, painting and Undo. A separate setup test accepted the Steam and game folders and switched the catalog on restart when a secondary library containing RE2 was connected and disconnected.

The archive passed its ZIP integrity check. Each archived file matched its packaged counterpart byte for byte. A rule-based scan checked 1,640 entries including nested ZIPs for private filenames, developer paths, credential markers and bundled EPB/ECF files, with no matches. The executable is unsigned. The VirusTotal links are hash lookups.

## Русский

Прошли 209 автоматических тестов. При первом запуске Windows-сборки проверены два чистых профиля с файлами установленной игры. Для проверки Vanilla использована отдельная библиотека Steam без Workshop. Подготовка заняла 30.4 с, в редакторе и при экспорте был доступен Empyrion. С установленным RE2 автоматический поиск нашёл игру и сценарий. Подготовка заняла 49.4 с, в редакторе были доступны оба варианта.

В обоих профилях открыт Thanatos на 943 блока. При чтении экспортированных EPB координаты и упакованные данные блоков совпали с оригиналом. Проверены тяга по шести направлениям, полёт в конструкторе, поворот, покраска и отмена. Отдельно проверены выбор папки Steam и папки игры, а также обновление каталога после подключения и отключения второй библиотеки с RE2 и перезапуска редактора.

ZIP прошёл проверку целостности и побайтовое сравнение со сборкой. Поиск по правилам проверил 1640 записей, включая вложенные ZIP. Совпадений с проверяемыми признаками приватных файлов, локальных путей разработчика, учётных данных и вложенных EPB/ECF не обнаружено. EXE без цифровой подписи. Ссылки VirusTotal ведут на поиск по хэшу.
