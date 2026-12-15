# 캐론 삽입 명령

## 요약

캐론 문자를 a, i, o, u, A, I, O, 또는 U를 입력하여 삽입합니다.

## 설명

이 명령을 선택한 후 a, i, o, u, A, I, O 또는 U를 입력하면 커서 위치에 캐론이 붙은 문자(ǎ, ǐ, ǒ, ǔ, Ǎ, Ǐ, Ǒ 또는 Ǔ)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **반대 곡절 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **반대 곡절 부호**
- 도구 모음: ![캐론 삽입](../../images/insert_caron.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+SHIFT+6
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_CARON (4369)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4369);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4369
```
