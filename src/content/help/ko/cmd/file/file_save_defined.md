# 저장할 인코딩 목록 명령

## 요약

지정한 인코딩을 사용하여 현재 파일을 저장합니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성되며, 미리 정의된 인코딩 중에서 선택할 수 있습니다. 문서에 제목이 있으면 이 명령은 지정한 인코딩을 사용하여 현재 파일을 저장합니다. 문서가 제목 없음이면 **다른 이름으로 저장** 대화 상자가 나타나며, 여기에서 저장할 파일 이름을 입력할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **저장** \> **인코딩으로 저장** \> **(인코딩 선택)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_FILE_SAVE_DEFINED through EEID_FILE_SAVE_DEFINED + 255 (from 7680 through 7680 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7680 + i);  // i is an integer from 0
through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7680  + i  ' i is an integer from 0
through 255
```
