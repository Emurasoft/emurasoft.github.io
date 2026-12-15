# 곡절 삽입 명령

## 요약

곡절 악센트 기호 문자를 a, e, i, o, u, A, E, I, O 또는 U를 입력하여 삽입합니다.

## 설명

이 명령을 선택한 후 a, e, i, o, u, c, g, h, j, s, w, y, A, E, I, O, U, C, G, H, J, S, W 또는 Y를 입력하면 커서 위치에 서컴플렉스 악센트가 붙은 문자(â, ê, î, ô, û, ĉ, ĝ, ĥ, ĵ, ŝ, ŵ, ŷ, Â, Ê, Î, Ô, Û, Ĉ, Ĝ, Ĥ, Ĵ, Ŝ, Ŵ 또는 Ŷ)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **곡절 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **곡절 부호**
- 도구 모음: ![곡절 삽입](../../images/insert_circumflex.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+6
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_CIRCUMFLEX (4305)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID (4305);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4305
```
