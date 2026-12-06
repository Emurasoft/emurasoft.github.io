# EmEditor MCP 서버

MCP(Model Context Protocol)를 사용하면 AI 앱을 외부 서비스에 연결할 수 있습니다. EmEditor는 AI 앱이 EmEditor 정보에 액세스할 수 있도록 하는 MCP 서버를 제공합니다.

## EmEditor 도움말 페이지 MCP

[EmEditor 도움말 페이지 MCP 서버](https://github.com/Emurasoft/emeditor-help-mcp)(MCP 서버 이름 `emeditor-help-mcp`)는 [help.emeditor.com](https://help.emeditor.com)에 호스팅되어 있는 EmEditor 도움말 페이지에 대한 액세스를 제공합니다. 도움말 페이지를 검색하는 도구와 도움말 페이지를 읽는 도구, 두 가지 도구가 있습니다.

이 MCP 서버를 AI 앱과 함께 사용하면 AI가 인터넷 전체 검색 도구보다 EmEditor 관련 질문에 더 정확하게 답변할 수 있습니다.

서버는 `https://help.emeditor.com/mcp`에 호스팅되어 있습니다. 연결에는 인증이 필요하지 않으며 Streamable HTTP 전송 프로토콜을 사용합니다.

## 이 MCP 서버 추가

사용하는 AI 앱에 따라 아래 지침을 따르십시오.

### EmEditor의 AI와 채팅

[AI와 채팅](../plugin/plugin_chat_with_ai)에는 EmEditor 도움말 페이지 MCP 커넥터가 기본 제공됩니다. 커넥터를 활성화하기만 하면 사용을 시작할 수 있습니다.

1. EmEditor에서 AI와 채팅을 엽니다. AI와 채팅이 설치되어 있지 않으면 [이 지침](../plugin/plugin_chat_with_ai)을 참조하십시오.
2. AI와 채팅에서 사이드바 상단의 **⚙️** 버튼을 클릭하고 **설정**을 선택합니다. **MCP 커넥터** 페이지로 이동합니다.
3. **EmEditor 도움말 페이지**를 활성화합니다. 새 채팅에서 커넥터를 사용할 수 있게 됩니다.

### Claude

1. Claude를 열고 **플러그인**으로 이동합니다.
2. **추가** > **마켓플레이스 추가**를 클릭하고 **리포지토리에서 추가**를 선택합니다.
3. `Emurasoft/claude-plugin`을 입력합니다. 선택적으로 **자동으로 동기화**를 선택합니다. **동기화**를 클릭합니다.
4. **플러그인** 목록으로 돌아갑니다. **EmEditor 도움말 페이지**를 클릭하고 **설정 완료**를 클릭합니다. **help** 커넥터에서 **추가**를 클릭합니다. 기본 커넥터 설정으로 확인합니다. **help** 커넥터에서 **연결**을 클릭한 다음 **완료**를 클릭합니다.

플러그인은 동일한 계정으로 로그인한 상태에서 다음에 세션을 시작할 때 Claude Code에 `emeditor-help-pages@synced`로 로드됩니다.

### Claude Code

1. 터미널에서 마켓플레이스를 추가합니다: `claude plugin marketplace add Emurasoft/claude-plugin`.
2. 플러그인을 설치합니다: `claude plugin install emeditor-help-pages@emurasoft`.
3. 새 세션을 시작하거나 `/reload-plugins`를 실행하고, `help` 서버가 `/mcp`로 연결되어 있는지 확인합니다.

### ChatGPT

1. **설정** > **보안 및 로그인**으로 이동합니다.
2. **개발자 모드**를 활성화합니다.
3. **설정**을 닫고 **플러그인** 페이지로 이동합니다.
4. **+**를 클릭하고 **앱 만들기**를 클릭합니다.
5. **MCP 앱 만들기**를 클릭합니다.
6. **새 플러그인**에서 다음 필드를 설정한 다음 **만들기**를 클릭합니다.
   - **이름**: `EmEditor Help Pages`
   - **연결**: `https://help.emeditor.com/mcp`
   - **인증**: **인증 없음**
   - 하단의 면책 조항을 확인합니다.

### 기타 앱

위에 나열되지 않은 앱은 MCP 서버를 추가하는 지침을 찾아보십시오. 메시지가 표시되면 다음 연결 정보를 사용합니다.

- **이름**: `EmEditor Help Pages`
- **서버 URL**: `https://help.emeditor.com/mcp`
- **인증 유형**: 인증 없음
- **전송 프로토콜**: Streamable HTTP

## 채팅 앱에서 MCP 서버 사용

앱에서 MCP 커넥터를 활성화한 후 EmEditor 관련 질문을 시도해 보십시오. 예:

> EmEditor의 AI와 채팅이란 무엇입니까?

응답을 생성하는 동안 AI가 EmEditor 도움말 페이지 커넥터를 사용하여 정보를 가져오고 있음을 나타내는 메시지가 앱에 표시될 수 있습니다. 응답에는 도움말 페이지에서 직접 가져온 해당 주제에 대한 정확하고 최신 정보가 포함되어야 합니다.
