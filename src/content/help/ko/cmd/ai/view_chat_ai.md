# AI와 채팅 명령

## 요약

AI와 채팅 막대를 표시하거나 숨깁니다.

## 설명

AI와 채팅 막대를 표시하거나 숨깁니다. **사용자 지정** 대화 상자의 [**AI 프롬프트** 페이지](../../dlg/customize/ai_list/index)에 정의된 AI 프롬프트에서 **AI와 채팅으로 저장** 체크 박스가 선택되어 있으면, AI와 주고받은 내용이 AI와 채팅 막대에 표시됩니다. 이 명령은 **사용자 지정** 대화 상자의 [**AI 옵션** 페이지](../../dlg/customize/ai/index)에서 **AI 활성화** 체크 박스가 선택되어 있을 때만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **AI** \> **AI와 채팅**
- [모든 명령](../tools/all_commands): **AI** \> **AI와 채팅**
- 도구 모음: ![AI와 채팅](../../images/view_chat_ai.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_VIEW_CHAT_AI (23254)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23254);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23254
```
