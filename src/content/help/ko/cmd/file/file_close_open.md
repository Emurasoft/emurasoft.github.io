# 닫은 후 열기 명령

## 요약

현재 파일을 닫은 후 기존의 다른 파일을 엽니다.

## 설명

이 명령은 **열기** 대화 상자를 표시하며, EmEditor에서 열 파일을 선택할 수 있습니다. 파일을 선택하면 이전 파일의 변경 내용을 저장할지 묻는 메시지가 표시됩니다. 예 또는 아니요 중 하나를 선택하면 선택한 파일이 열립니다.

현재 EmEditor 창이 제목 없음이고 문자가 입력되지 않았으면 이 명령은 [**열기** 명령](file_open)과 같이 동작합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **닫은 후 열기**
- 도구 모음: ![닫은 후 열기](../../images/filecloseopen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_CLOSE_OPEN (4098)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4098);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4098
```
