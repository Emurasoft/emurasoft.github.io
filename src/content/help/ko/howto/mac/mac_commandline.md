# 터미널에서 emeditor 명령을 사용하려면

EmEditor for Mac에는 터미널에서 EmEditor로 파일을 여는 `emeditor` 명령이 포함되어 있습니다. 이 명령은 Windows의 `EmEditor.exe`와 같은 옵션을 사용하며, 옵션은 [명령 줄 옵션 사용](../file/file_commandline)에 설명되어 있습니다.

## 명령을 설정하려면

1. EmEditor가 **응용 프로그램** 폴더에 있고 그곳에서 EmEditor를 열었는지 확인합니다.
2. **EmEditor** 메뉴에서 **명령 줄 도구 설치**를 선택합니다.
3. **명령 복사**를 클릭하고 명령을 터미널에 붙여 넣은 다음 실행합니다. 터미널에서 암호를 묻습니다.

이 명령은 앱 안의 `emeditor` 명령에 대한 링크를 `/usr/local/bin`에 만듭니다.

```text
sudo mkdir -p /usr/local/bin && sudo ln -sf '/Applications/EmEditor.app/Contents/Resources/bin/emeditor' /usr/local/bin/emeditor
```

EmEditor를 디스크 이미지나 다운로드한 폴더에서 실행하는 경우, **명령 줄 도구 설치**는 먼저 EmEditor를 **응용 프로그램** 폴더로 이동하라고 요청합니다.

## 명령을 사용하려면

```text
emeditor [options] [file ...]
```

- 옵션은 Windows와 마찬가지로 `/` 또는 `-`로 시작합니다: `emeditor /l 150 /cl 3 file.txt`.
- `emeditor -h`는 옵션을 표시합니다.
- `--`는 옵션의 끝을 나타내므로 파일 이름이 `-`로 시작할 수 있습니다.
- 파일을 지정하지 않으면 EmEditor가 앞으로 나옵니다.
- 파일이 없으면 명령이 파일을 만들지 묻습니다. `/ncp`를 사용하면 묻지 않고 만듭니다.

### 예시

```text
emeditor file.txt
emeditor /l 150 file.txt
emeditor /r /cp 932 file.txt
emeditor /cmp old.txt new.txt
emeditor /csv TSV data.txt
emeditor /fast huge.log
emeditor /fi needle /fr ~/src/*.txt
emeditor /cps 65001 /slf /sa out.txt in.txt
```

## Mac에서 작동하는 옵션

용도 | 옵션
--|--
파일 열기 | `/l`, `/cl`, `/r`, `/rh`, `/cp`, `/c`, `/csv`, `/fast`, `/tail`, `/nr`, `/ncp`, `/ng`, `/pos`, `/fh`, `/ims`, `/rr`, `/eesln`
새 문서, 대화 상자 | `/n`, `/od`, `/i`, `/iq`, `/iqr`
닫기 | `/ca`, `/car`, `/sca`
비교 | `/cmp`
인쇄 | `/p`
변환 및 저장 | `/sa`, `/cps`, `/ss+`, `/ss-`, `/scrlf`, `/scr`, `/slf`
작업 영역 | `/ws`, `/wsf`, `/wss`, `/wsse`, `/wssf`, `/wssef`, `/clw`
파일 내 찾기, 파일 내 바꾸기 | `/fi`, `/fc`, `/fr`, `/x`, `/fw`, `/fd`, `/max`, `/fu`, `/fn`, `/fn2` - `/fn6`, `/uob`, `/gcf`, `/gib`, `/ffminmd`, `/ffmaxmd`, `/extla`, `/extlb`, `/extsep`, `/rw`, `/bk`, `/ko`
열린 파일에서 찾기 및 바꾸기 | `/ff`, `/mc`, `/ri`, `/rw`, `/rc`, `/fw`, `/x`
MCP 서버 | `/mcp`

`/mcp`는 AI 앱이 EmEditor MCP 서버를 시작할 때 사용합니다. EmEditor for Mac v26.5.1 이상이 필요합니다. [EmEditor MCP 서버](../mcp/index#mcp-command)를 참조하십시오.

## Windows와의 차이점

- `/pos`는 주 화면의 왼쪽 위 모서리를 기준으로 한 포인트 단위 값을 사용합니다.
- `/p`는 인쇄 패널을 표시하지 않고 기본 프린터로 인쇄합니다.
- `/fi` 또는 `/fc`로 폴더를 처음 검색할 때 EmEditor가 폴더를 선택하라고 요청합니다. [Mac의 파일, 폴더 및 권한](mac_files_permissions)을 참조하십시오.
- 다음 옵션은 Mac에서 효과가 없습니다: `/mf`(매크로 실행), `/sp`(별도 프로세스), `/act`, `/cd`, `/di`, `/layout`, `/hide`, `/ti`, `/eh`, `/ne`, `/fhf`, `/fzy`, `/xnr`, 그리고 트레이 아이콘, 점프 목록, 등록에 관한 옵션(`/register`, `/regkey` 등).
