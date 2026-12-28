# Shell 개체

이 개체는 프로그램을 시작하고 Windows의 정보를 읽습니다. 사용하려면 `shell`이라고 씁니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`ForegroundWindow`](foreground_window) | 현재 전경 창을 검색합니다. |
| [`KeepRunning`](keep_running) | V8을 사용하는 동안 매크로를 계속 실행할지를 나타내는 플래그를 검색하거나 설정합니다. |
| [`windows`](windows) | 최상위 Windows 컬렉션을 반환합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`CreateFolder`](create_folder) | 폴더를 만듭니다. |
| [`DeleteFile`](delete_file) | 지정한 하나 이상의 파일을 삭제합니다. |
| [`DeleteFolder`](delete_folder) | 지정한 하나 이상의 폴더와 그 내용을 삭제합니다. |
| [`FileExists`](file_exists) | 지정한 파일이 있으면 true를, 없으면 false를 반환합니다. |
| [`FindWindow`](find_window) | 클래스 이름 또는 창 제목(또는 둘 다)으로 최상위 Window 개체를 찾습니다. |
| [`FolderExists`](folder_exists) | 지정한 폴더가 있으면 true를, 없으면 false를 반환합니다. |
| [`GetEnv`](get_env) | 환경 변수를 검색합니다. |
| [`GetFileAttributes`](get_file_attributes) | 지정한 파일 또는 폴더의 특성을 반환합니다. |
| [`GetKeyState`](get_key_state) | 지정한 가상 키의 상태를 검색합니다. |
| [`Run`](run) | 새 프로세스에서 프로그램을 실행합니다. |
| [`SendKeys`](send_keys) | 활성 창에 하나 이상의 키 입력(또는 마우스 동작)을 보냅니다. |
| [`SetFileAttributes`](set_file_attributes) | 지정한 파일 또는 폴더의 특성을 설정합니다. |

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
create_folder
delete_file
delete_folder
file_exists
find_window
folder_exists
foreground_window
keep_running
get_env
get_file_attributes
get_key_state
run
send_keys
set_file_attributes
windows
```
