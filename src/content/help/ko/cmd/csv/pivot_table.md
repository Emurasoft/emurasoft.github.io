# 피벗 테이블 명령

## 요약

CSV 문서에서 피벗 테이블을 만듭니다.

## 설명

이 명령은 [**피벗 테이블** 대화 상자](../../dlg/pivot_table/index)를 표시하고, CSV 문서에서 피벗 테이블을 만듭니다. 이 명령은 필터 등으로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **피벗 테이블**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **피벗 테이블**
- 도구 모음: ![피벗 테이블](../../images/pivot_table.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_PIVOT_TABLE (4081)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4081);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4081
```
