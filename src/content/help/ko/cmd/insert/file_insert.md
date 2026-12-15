# 삽입 명령

## 요약

현재 커서 위치에 지정된 파일을 삽입합니다.

## 설명

이 명령은 **삽입** 대화 상자를 표시하며, 여기에서 현재 파일에 삽입할 파일을 선택할 수 있습니다. 파일을 선택하면 이 명령은 선택한 파일을 읽고 그 내용을 커서 위치에 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **삽입**
- [모든 명령](../tools/all_commands): **삽입** \> **삽입**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_INSERT (4108)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4108);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4108
```
