# 반전된 물음표 삽입 명령

## 요약

반전된 물음표를 삽입합니다.

## 설명

커서 위치에 거꾸로 된 물음표(¿)를 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **기호** \> **반전된 물음표**
- [모든 명령](../tools/all_commands): **삽입** \> **기호** \> **반전된 물음표**
- 도구 모음: ![반전된 물음표 삽입](../../images/insert_inverted_question.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+CTRL+SHIFT+/
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_INVERTED_QUESTION (4312)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Text="¿";
```

### \[VBScript\]

```vbscript
document.selection.Text="¿"
```
