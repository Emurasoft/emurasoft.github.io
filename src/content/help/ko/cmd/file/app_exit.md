# 닫기 명령

## 요약

현재 파일을 닫습니다.

## 설명

현재 창을 닫습니다. 문서가 수정되었으면 변경 내용을 저장할지 선택하는 메시지가 나타납니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 [**모두 닫기** 명령](exit_all)과 같이 모든 문서가 닫힙니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **닫기**
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **닫기**
- 도구 모음: ![닫기 버튼](../../images/appexit.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+F4 or CTRL+W
- 기본 바로 가기 키 (Mac): ⌘W

## 플러그인 명령 ID

```
EEID_APP_EXIT (4117)
```

## 매크로

### \[JavaScript\]

```javascript
document.close();
```

### \[VBScript\]

```vbscript
document.close
```
