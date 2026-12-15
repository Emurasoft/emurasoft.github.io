# 시스템 기본 인코딩으로 저장 명령

## 요약

[시스템 기본 인코딩](../../glossary/systemdefaultencoding)을 사용하여 현재 파일을 저장합니다.

## 설명

이 명령은 문서가 제목 없음이 아니면 [시스템 기본 인코딩](../../glossary/systemdefaultencoding)을 사용하여 현재 파일 이름으로 문서를 저장합니다. 문서가 제목 없음이면 **다른 이름으로 저장** 대화 상자가 나타나며, 여기에서 저장할 파일 이름을 입력할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **저장** \> **인코딩으로 저장** \> **시스템 기본값으로 저장**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_SAVE_ANSI (4102)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4102);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4102
```
