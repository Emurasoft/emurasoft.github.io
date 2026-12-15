# 구문 검사 명령

## 요약

현재 문서의 구문을 검사하고 결과를 표시합니다.

## 설명

현재 문서의 구문을 검사하고 결과를 구문 검사기에 표시합니다. 이 명령은 속성 대화 상자의 [**구문 검사** 페이지](../../dlg/properties/validation/index)에서 **구문 검사 사용** 체크 박스가 선택되어 있을 때만 사용할 수 있습니다. 문서 유형이 CSV이면 문서가 CSV 모드여야 합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **구문 검사**
- 도구 모음: ![구문 검사](../../images/csv_validate.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CSV_VALIDATE (3990)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3990);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3990
```
