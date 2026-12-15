# 줄 결합 명령

## 요약

CSV 문서에서 세로로 인접한 중복 셀을 결합합니다.

## 설명

이 명령은 [**줄 결합** 대화 상자](../../dlg/combine_lines/index)를 표시하고, CSV 문서에서 세로로 인접한 중복 셀을 결합합니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **줄 결합**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **줄 결합**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COMBINE_LINES (4060)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4060);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4060
```
