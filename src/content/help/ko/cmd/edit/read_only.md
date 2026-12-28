# 읽기 전용 명령

## 요약

현재 파일의 읽기 전용 상태를 설정/해제합니다.

## 설명

읽기 전용을 켜거나 끕니다. 읽기 전용이 켜져 있는 동안에는 문서를 편집할 수 없습니다.

빠른 보기 모드에서 읽기 전용을 켜면 편집도 꺼지고, 끄면 편집할 수 있게 됩니다. 문서에 저장하지 않은 편집 내용이 있으면 EmEditor는 저장할지 묻습니다. 자세한 내용은 [빠른 보기 모드에서 매우 큰 파일을 열고 편집하려면](../../howto/file/file_fast_view)을 참조하십시오.

## 실행하는 방법

- 기본 메뉴: **편집** \> **읽기 전용**
- [모든 명령](../tools/all_commands): **편집** \> **고급** \> **읽기 전용**
- 도구 모음: ![읽기 전용](../../images/read_only.webp)
- 상태 표시줄: **READ** 더블 클릭
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_READ_ONLY (4113)
```

## 매크로

### \[JavaScript\]

```javascript
document.ReadOnly=true;
or
document.ReadOnly=false;
```

### \[VBScript\]

```vbscript
document.ReadOnly=true
or
document.ReadOnly=false
```
