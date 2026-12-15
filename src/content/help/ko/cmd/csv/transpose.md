# 행/열 바꾸기 명령

## 요약

CSV 문서의 행과 열을 바꿉니다.

## 설명

CSV 문서의 행과 열을 서로 바꿉니다. 이 명령은 필터 등으로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **행/열 바꾸기**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **행/열 바꾸기**
- 도구 모음: ![행/열 바꾸기 버튼](../../images/transpose.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TRANSPOSE (4082)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4082);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4082
```
