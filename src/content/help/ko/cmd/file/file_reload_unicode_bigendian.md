# UTF-16BE로 다시 로드 명령

## 요약

현재 파일을 유니코드 (UTF-16BE) 인코딩을 사용하여 다시 로드합니다.

## 설명

이 명령은 유니코드 (UTF-16BE) 인코딩을 사용하여 디스크에서 현재 파일을 다시 로드합니다. EmEditor에서 문서가 변경되었으면 "변경 내용을 취소하시겠습니까?"라는 메시지가 나타납니다. **예**를 선택하면 변경 내용을 저장하지 않고 버린 다음 새 내용을 다시 로드합니다. **아니요**를 선택하면 다시 로드를 중단하고 문서를 계속 편집할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **다시 로드** \> **UTF-16BE**
- [모든 명령](../tools/all_commands): **파일** \> **다시 로드** \> **UTF-16BE**
- 도구 모음: ![다시 로드 버튼](../../images/reload.webp) (화살표 부분) > **UTF-16BE**
- 상태 표시줄: (**인코딩** 더블 클릭) \> **UTF-16BE**
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_RELOAD_UNICODE_BIGENDIAN (4261)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4261);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4261
```
