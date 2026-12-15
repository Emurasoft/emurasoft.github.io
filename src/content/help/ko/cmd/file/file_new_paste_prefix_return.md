# 새 파일, 따옴표와 개행 문자로 붙여넣기 명령

## 요약

새 파일을 생성하고 현재 선택 영역을 따옴표와 개행 문자로 붙여넣습니다.

## 설명

이 명령은 [**새 텍스트** 명령](file_new)을 실행한 후 [**따옴표 및 개행 문자와 함께 붙여넣기** 명령](../edit/paste_prefix_return)을 실행하는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **새로 만들기** \> **새 파일, 따옴표 내 붙여넣기 및 개행 문자**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_NEW_PASTE_PREFIX_RETURN (4272)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4272
```
