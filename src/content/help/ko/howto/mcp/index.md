# EmEditor MCP 서버

MCP(Model Context Protocol)를 사용하면 AI 앱을 외부 서비스에 연결할 수 있습니다. EmEditor는 AI 앱이 EmEditor와 EmEditor 정보에 액세스할 수 있도록 하는 MCP 서버를 제공합니다.

## EmEditor MCP

EmEditor MCP 서버(MCP 서버 이름 `emeditor`)를 사용하면 Claude 같은 AI 앱이 EmEditor를 제어할 수 있습니다. AI는 문서를 읽고, 검색하고, 편집하며, 파일을 열고 저장하고, CSV 도구를 사용하고, 매크로를 실행할 수 있습니다.

이 서버는 EmEditor에 기본 제공됩니다. Windows에서는 **ChatAI** 플러그 인도 필요합니다. 이 플러그 인은 EmEditor의 Microsoft Store, `.appinstaller` 및 `.msix` 버전에 포함되어 있습니다. `.msi` 또는 휴대용 버전을 사용하는 경우 먼저 [플러그 인을 설치](../plugin/plugin_chat_with_ai)하십시오. EmEditor for Mac에는 플러그 인이 필요하지 않습니다. 서버를 시작하려면 **사용자 지정** > **AI 옵션**으로 이동하여 **AI 활성화**와 **MCP 서버 활성화**를 켭니다. 서버는 인터넷을 통하지 않고 로컬에서 EmEditor에 연결합니다. EmEditor가 실행 중이 아니면 AI가 `StartEmEditor` 도구로 EmEditor를 열 수 있습니다. 다른 도구를 사용하려면 EmEditor가 실행 중이어야 합니다. 서버는 표준 입출력(stdio) 전송을 사용하며, MCP 클라이언트는 EmEditor의 `/mcp` 옵션으로 서버를 시작합니다. [서버를 시작하는 명령](#mcp-command)을 참조하십시오. EmEditor for Windows가 관리자 권한으로 실행되는 경우 AI 앱도 관리자 권한으로 실행해야 합니다.

### 서버를 시작하는 명령 {#mcp-command}

AI 앱은 [`/mcp` 옵션](../file/file_commandline#commandline-options)을 지정하여 EmEditor를 실행함으로써 EmEditor MCP 서버를 시작합니다. `/mcp`는 첫 번째 인수여야 하며 소문자로 지정해야 합니다.

| EmEditor | 명령 | 인수 |
| --- | --- | --- |
| Microsoft Store, `.appinstaller`, `.msix` 및 `.msi` 버전 | `emeditor.exe` | `/mcp` |
| 휴대용 버전 | EmEditor 폴더에 있는 `EmEditor.exe`의 전체 경로 | `/mcp` |
| EmEditor for Mac | `/Applications/EmEditor.app/Contents/MacOS/EmEditor` | `/mcp` |

- 앱이 `emeditor.exe`를 찾지 못하면 앱을 다시 시작하거나 전체 경로를 사용하십시오. Microsoft Store, `.appinstaller` 및 `.msix` 버전에서는 `C:\Users\Example\AppData\Local\Microsoft\WindowsApps\emeditor.exe`, `.msi` 버전에서는 일반적으로 `C:\Users\Example\AppData\Local\Programs\EmEditor\EmEditor.exe`입니다.
- Mac에서 `/mcp`를 사용하려면 EmEditor for Mac v26.5.1 이상이 필요합니다. v26.5.0에서는 명령에 `/Applications/EmEditor.app/Contents/Helpers/emeditor-mcp`를 지정하고 인수는 지정하지 마십시오.
- `/mcp`를 지정하면 EmEditor 창이 열리지 않습니다. AI 앱을 실행 중인 EmEditor에 연결하는 `emeditor-mcp`가 실행됩니다.

## EmEditor 도움말 페이지 MCP

[EmEditor 도움말 페이지 MCP 서버](https://github.com/Emurasoft/emeditor-help-mcp)(MCP 서버 이름 `emeditor-help-mcp`)는 [help.emeditor.com](https://help.emeditor.com)에 호스팅되어 있는 EmEditor 도움말 페이지에 대한 액세스를 제공합니다. 도움말 페이지를 검색하는 도구와 도움말 페이지를 읽는 도구, 두 가지 도구가 있습니다.

이 MCP 서버를 AI 앱과 함께 사용하면 AI가 인터넷 전체 검색 도구보다 EmEditor 관련 질문에 더 정확하게 답변할 수 있습니다. 이 MCP 서버의 응답은 EmEditor MCP가 정확한 매크로를 작성하는 데도 도움이 됩니다.

서버는 `https://help.emeditor.com/mcp`에 호스팅되어 있습니다. 연결에는 인증이 필요하지 않으며 Streamable HTTP 전송 프로토콜을 사용합니다.

## EmEditor MCP 사용

EmEditor MCP는 기본적으로 꺼져 있습니다. 앱을 연결하기 전에 다음 지침에 따라 EmEditor MCP를 켜십시오.

1. 메뉴에서 **AI** > **사용자 지정** > **AI 옵션**을 선택합니다.
2. **AI 활성화**와 **MCP 서버 활성화**를 켭니다.
3. 사용하는 AI 앱에 서버를 추가합니다. Claude, Claude Code, ChatGPT 및 기타 앱에서의 단계는 [MCP 서버 추가](#adding-mcp-servers)를 참조하십시오.

## MCP 서버 추가 {#adding-mcp-servers}

사용하는 AI 앱에 따라 아래 지침을 따르십시오.

### EmEditor의 AI와 채팅

[AI와 채팅](../plugin/plugin_chat_with_ai)에는 EmEditor 및 EmEditor 도움말 페이지 MCP 커넥터가 기본 제공됩니다. 커넥터를 활성화하기만 하면 사용을 시작할 수 있습니다. **EmEditor** 커넥터는 편집기를 제어하는 로컬 서버이고, **EmEditor 도움말 페이지** 커넥터는 도움말 페이지를 제공합니다.

1. EmEditor에서 AI와 채팅을 엽니다. AI와 채팅이 설치되어 있지 않으면 [이 지침](../plugin/plugin_chat_with_ai)을 참조하십시오.
2. AI와 채팅에서 사이드바 상단의 **⚙️** 버튼을 클릭하고 **설정**을 선택합니다. **MCP 커넥터** 페이지로 이동합니다.
3. **EmEditor**와 **EmEditor 도움말 페이지**를 활성화합니다. 새 채팅에서 커넥터를 사용할 수 있게 됩니다.

### Claude

1. Claude를 열고 **플러그인**으로 이동합니다.
2. **추가** > **마켓플레이스 추가**를 클릭하고 **리포지토리에서 추가**를 선택합니다.
3. `Emurasoft/claude-plugin`을 입력합니다. 선택적으로 **자동으로 동기화**를 선택합니다. **동기화**를 클릭합니다.
4. **플러그인** 목록으로 돌아갑니다. **EmEditor**를 클릭하고 **추가**를 클릭합니다. 이렇게 하면 EmEditor MCP 서버가 설치됩니다.
5. **EmEditor 도움말 페이지**를 클릭하고 **설정 완료**를 클릭합니다. **help** 커넥터에서 **추가**를 클릭합니다. 기본 커넥터 설정으로 확인합니다. **help** 커넥터에서 **연결**을 클릭한 다음 **완료**를 클릭합니다.

다음에 같은 계정으로 로그인하여 세션을 시작하면 Claude Code에서 플러그인이 `emeditor-mcp@synced` 및 `emeditor-help-pages@synced`로 로드됩니다.

EmEditor MCP 서버를 사용하려면 EmEditor에서 **MCP 서버 활성화**를 켜야 합니다. EmEditor가 실행 중이 아니면 AI에게 열어 달라고 요청하십시오. EmEditor가 관리자 권한으로 실행되는 경우 Claude도 관리자 권한으로 실행해야 합니다.

### Claude Code

1. 터미널에서 마켓플레이스를 추가합니다.

```
claude plugin marketplace add Emurasoft/claude-plugin
```

2. 플러그인을 설치합니다.

```
claude plugin install emeditor-mcp@emurasoft
claude plugin install emeditor-help-pages@emurasoft
```

3. 새 세션을 시작하거나 `/reload-plugins`를 실행한 다음, `/mcp`로 `emeditor` 및 `help` 서버가 연결되어 있는지 확인합니다.

EmEditor MCP 서버를 사용하려면 EmEditor에서 **MCP 서버 활성화**를 켜야 합니다. EmEditor가 실행 중이 아니면 AI에게 열어 달라고 요청하십시오. EmEditor가 관리자 권한으로 실행되는 경우 Claude Code도 관리자 권한으로 실행해야 합니다.

### ChatGPT

ChatGPT 데스크톱 앱은 로컬 EmEditor MCP 서버를 시작할 수 있습니다. 웹의 ChatGPT는 EmEditor 도움말 페이지 MCP만 실행할 수 있으며 EmEditor MCP는 실행할 수 없습니다.

1. ChatGPT 데스크톱 앱을 열고 **편집** > **설정** > **플러그인**으로 이동합니다.
2. **추가** > **MCP 서버 추가**를 클릭합니다. **이름**을 `EmEditor`로 설정하고 **STDIO**를 선택한 다음 [서버를 시작하는 명령](#mcp-command)에 따라 명령과 인수(`/mcp`)를 설정합니다. **저장**을 클릭합니다.
3. **서버 추가**를 다시 클릭합니다. **이름**을 `EmEditor Help Pages`로 설정하고 **Streamable HTTP**를 선택한 다음 **URL**을 `https://help.emeditor.com/mcp`로 설정합니다. **저장**을 클릭합니다.
4. **다시 시작**을 클릭합니다.
5. 입력란에 `/mcp`를 입력하고 EmEditor 및 EmEditor 도움말 페이지 서버가 연결되어 있는지 확인합니다.

### 기타 앱

위에 나열되지 않은 앱의 경우 MCP 서버를 추가하는 방법을 찾아보십시오. 메시지가 표시되면 다음 연결 정보를 사용하십시오.

EmEditor 도움말 페이지 MCP 서버:

- **이름**: `EmEditor Help Pages`
- **서버 URL**: `https://help.emeditor.com/mcp`
- **인증 유형**: 인증 없음
- **전송 프로토콜**: Streamable HTTP

EmEditor MCP 서버:

- **이름**: `EmEditor`
- **명령**: [서버를 시작하는 명령](#mcp-command)을 참조하십시오.
- **인수**: `/mcp`
- **전송 프로토콜**: stdio

EmEditor MCP 서버를 사용하려면 EmEditor에서 **MCP 서버 활성화**를 켜야 합니다. EmEditor가 실행 중이 아니면 AI에게 열어 달라고 요청하십시오. Windows에서는 앱이 EmEditor와 같은 권한 수준으로 실행되어야 합니다. Mac에서는 서버가 EmEditor가 사용할 수 있는 파일과 폴더만 열 수 있습니다. [Mac의 파일, 폴더 및 권한](../mac/mac_files_permissions)을 참조하십시오.

## 채팅 앱에서 MCP 서버 사용

앱에서 MCP 커넥터를 활성화한 후 EmEditor 관련 질문을 해 보십시오. 예를 들면 다음과 같습니다.

> EmEditor의 AI와 채팅이란 무엇입니까?

응답을 생성하는 동안 앱에 AI가 EmEditor 도움말 페이지 커넥터를 사용하여 정보를 가져오고 있다는 메시지가 표시될 수 있습니다. 응답에는 도움말 페이지에서 직접 가져온 정확한 최신 정보가 포함되어야 합니다.

## EmEditor MCP의 보안

EmEditor MCP는 허가된 연결만 이루어지도록 여러 가지 조치를 취합니다.

AI 앱이 `/mcp` 옵션으로 EmEditor를 실행하면 EmEditor는 중계 프로그램(shim)인 `emeditor-mcp`를 시작합니다. AI 앱은 중계 프로그램에 MCP로 연결하고, 중계 프로그램은 Windows에서는 명명된 파이프, Mac에서는 Unix 소켓을 통해 실행 중인 EmEditor에 연결합니다. 다음 그림은 Windows에서의 연결을 보여 줍니다.

```text
+----------+    MCP (stdio)    +------------------+   named pipe   +--------------+
|  AI app  | <---------------> | emeditor-mcp.exe | <------------> | EmEditor.exe |
+----------+                   |      (shim)      |                +--------------+
                               +------------------+
```

- EmEditor에 대한 MCP 연결은 인터넷을 거치지 않고 STDIO를 통해 로컬로 이루어집니다.
- MCP 서버와 EmEditor는 서로의 디지털 서명을 확인합니다.
- Windows에서는 둘 사이의 명명된 파이프가 EmEditor의 무결성 수준으로 설정되므로, 일반 권한으로 실행되는 MCP 서버는 관리자 권한으로 실행되는 EmEditor에 연결할 수 없습니다. EmEditor를 관리자 권한으로 실행하는 경우 AI 앱과 MCP 서버도 관리자 권한으로 실행해야 합니다.
- Mac에서는 사용자 계정만 열 수 있는 Unix 소켓을 사용하며, 양쪽 모두 상대방이 같은 사용자로 실행되고 있는지 확인합니다. 일반 권한으로 실행되는 MCP 서버는 root로 실행되는 EmEditor에 연결할 수 없습니다.
- 각 도구에는 읽기 전용인지 또는 문서를 수정할 수 있는지를 나타내는 주석이 있으므로, AI 앱은 읽기만 하는 도구와 파일을 수정할 수 있는 도구를 구분할 수 있습니다.
