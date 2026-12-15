# 파일 분리 명령

## 요약

현 문서나 파일을 여러 파일로 분할하여 저장합니다.

## 설명

현재 문서 또는 파일을 일정한 줄 수마다 또는 책갈피가 설정된 줄 앞에서 여러 파일로 분할할 수 있는 [**파일 분리 마법사**](../../dlg/split_to_files/index)를 엽니다.
분할된 각 파일의 머리글이나 바닥글도 지정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **도구** \> **파일 분리**
- [모든 명령](all_commands): **도구** \> **분할/결합** \> **파일 분리**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SPLIT_TO_FILES (4606)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4606);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4606
```
