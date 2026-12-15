# Japanese Shift JIS로 저장 명령

## 요약

현재 파일을 일본어 Shift JIS 인코딩을 사용하여 저장합니다.

## 설명

이 명령은 문서가 제목 없음이 아니면 일본어 Shift JIS 인코딩을 사용하여 현재 파일을 저장합니다. 파일이 제목 없음이면 **다른 이름으로 저장** 대화 상자가 표시되며, 여기에서 저장할 파일 이름을 입력할 수 있습니다.

이 명령은 이전 버전의 EmEditor와의 호환성을 위해 남아 있습니다. 대신 [**저장할 인코딩 목록** 명령](file_save_defined)을 사용하여 일본어 Shift JIS를 지정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **저장** \> **인코딩으로 저장** \> **일본어 Shift JIS으로 저장**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_SAVE_932 (4265)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4265);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4265
```
