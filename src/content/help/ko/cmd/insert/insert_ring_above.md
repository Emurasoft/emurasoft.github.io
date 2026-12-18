# 링 삽입 명령

## 요약

a, u, A, U 또는 공백을 입력하여 링 부호가 붙은 문자를 삽입합니다..

## 설명

이 명령을 선택한 후 a, u, A 또는 U를 입력하면 커서 위치에 고리가 붙은 문자(å, ů, Å 또는 Ů)가 삽입되고, 공백을 입력하면 도 기호(°)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **링 발음 구별 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **링 발음 구별 부호**
- 도구 모음: ![링 삽입](../../images/insert_ring_above.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+2
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_RING_ABOVE (4308)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4308);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4308
```
