# 피벗 해제 명령

## 요약

CSV 데이터를 피벗 해제하여 열을 행으로 변환합니다.

## 설명

이 명령은 [**피벗 해제** 대화 상자](../../dlg/unpivot/index)를 표시하고, CSV 데이터를 평탄화하여 열을 행으로 변환합니다. 이 명령은 필터 등으로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **피벗 해제**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **피벗 해제**
- 도구 모음: ![피벗 해제 버튼](../../images/unpivot.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_UNPIVOT (4083)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4083);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4083
```
