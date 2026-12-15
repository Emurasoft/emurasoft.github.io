# 편집 기호 명령

## 요약

개행, EOF 및 탭 편집 기호를 표시하거나 숨깁니다.

## 설명

개행 문자, EOF, 탭 편집 기호를 전환합니다. 이 편집 기호는 각각
**[구성 속성](../../dlg/properties/index)** 대화 상자의 [**편집 기호** 페이지](../../dlg/properties/marks/index)에서
따로 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **편집 기호** \> **편집 기호 (개행 문자, EOF 및 탭)**
- 도구 모음: ![편집 기호 전환](../../images/marks.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_VIEW_MARKS (4370)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4370);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4370
```
