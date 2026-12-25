# AI 보조 글쓰기 명령

## 요약

AI 보조 글쓰기 기능을 켜거나 끕니다.

## 설명

현재 구성에서 AI 보조 글쓰기 기능을 켜거나 끕니다. 구성 속성의 [**AI 지원** 페이지](../../dlg/properties/ai_assist/index)에 있는 **AI 보조 글쓰기 사용** 체크 박스와 같은 설정입니다.

AI 보조 글쓰기를 켜면 줄 끝에서 입력한 후 커서 위치에 제안이 표시됩니다. 제안이 표시되는 동안 다음 키를 사용할 수 있습니다.

| 키 | 동작 |
| --- | --- |
| Tab 또는 End | 제안 전체를 적용합니다. |
| 오른쪽 화살표 | 다음 문자를 적용합니다. |
| Ctrl+오른쪽 화살표 | 다음 단어를 적용합니다. |
| Ctrl+Space | 다른 제안을 요청합니다. |
| Esc | 제안을 취소합니다. |

제안이 표시되어 있지 않으면 줄의 어느 위치에서나 Ctrl+Space를 눌러 제안을 요청할 수 있습니다.

이 명령은 **사용자 지정** 대화 상자의 [**AI 옵션** 페이지](../../dlg/customize/ai/index)에서 **AI 활성화** 체크 박스를 선택하고 공급자와 모델을 지정한 경우에만 사용할 수 있습니다.

이 명령은 EmEditor Professional에서만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **AI** \> **AI 보조 글쓰기**
- [모든 명령](../tools/all_commands): **AI** \> **AI 보조 글쓰기**
- 도구 모음: AI 도구 모음의 첫 번째 버튼
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_AI_ASSISTED_WRITING (23288)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23288);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23288
```
