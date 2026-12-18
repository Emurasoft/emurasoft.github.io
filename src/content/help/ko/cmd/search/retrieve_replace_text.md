# 바꿀 단어 설정 명령

## 요약

현재 단어 또는 선택 영역을 바꿀 문자열로 설정합니다.

## 설명

선택한 텍스트를, 선택한 텍스트가 없으면 커서 위치의 단어를 [**다음 바꾸기** 명령](replace_next)의 바꿀 문자열로 설정합니다. 이 명령을 실행한 후 [**다음 바꾸기** 명령](replace_next)을 선택하면 다음 검색어를 이 명령으로 지정한 단어로 바로 바꿉니다. [**바꾸기** 대화 상자](../../dlg/replace/index)는 이 명령으로 지정한 단어를 **바꾸기** 상자에 표시합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **바꿀 단어 설정**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_RETRIEVE_REPLACE_TEXT (4446)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4446);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4446
```
