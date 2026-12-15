# AI 프롬프트 명령

## 요약

지정한 AI 프롬프트를 질문합니다(여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성됩니다. 이 명령을 실행하면 **사용자 지정** 대화 상자의 [**AI 프롬프트** 페이지](../../dlg/customize/ai_list/index)에 정의된 AI 프롬프트를 질문할 수 있습니다. 이 명령을 실행하면 지정한 AI 프롬프트를 사용하여 AI에게 질문합니다.

## 실행하는 방법

- 기본 메뉴: **AI** \> **(AI 프롬프트)**
- [모든 명령](../tools/all_commands): **AI** \> **(AI 프롬프트)**
- 도구 모음: AI 도구 모음의 각 버튼
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_AI_ITEM1 through EEID_AI_ITEM1 + 1023 (from 29184 through 29184 + 1023)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(29184+i);  // i is an integer from 0 through 1023
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 29184+i  ' i is an integer from 0 through 1023
```
