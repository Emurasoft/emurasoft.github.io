# 옵션을 지정하여 비교 명령

## 요약

옵션을 지정하여 가장 최근에 본 두 문서를 비교합니다.

## 설명

[**파일 비교** 마법사](../../dlg/compare_wizard/index)를 열어 옵션을 지정하고 가장 최근에 본 두 문서를 비교합니다.

빠른 보기 모드의 문서도 문서의 모든 줄을 찾은 후에 비교할 수 있습니다. 문서가 빠른 보기 모드일 때는 [**주석 무시**](ignore_comment), [**다른 문서에 복사**](copy_to_other), [**다른 문서에 모두 복사**](copy_all_to_other) 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **비교** \> **옵션을 지정하여 비교**
- [모든 명령](../tools/all_commands): **비교** \> **옵션을 지정하여 비교**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COMPARE_OPTIONS (4493)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4493);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4493
```
