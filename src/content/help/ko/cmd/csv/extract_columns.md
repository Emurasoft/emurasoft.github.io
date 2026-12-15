# 열 추출하기 명령

## 요약

현 CSV 문서에서 지정된 열을 추출합니다.

## 설명

현재 CSV 문서에서 지정한 열을 추출합니다. 이 명령을 실행하면 [**열 추출하기** 대화 상자](../../dlg/extract_columns/index)가 표시되며, 여기서 옵션을 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **열 추출하기**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **열 추출하기**
- 도구 모음: ![열 추출하기](../../images/extract_columns.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EXTRACT_COLUMNS (3930)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3930);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3930
```
