// SVG 이미지 보안 및 처리 유틸리티

/**
 * SVG 문자열에서 위험한 요소를 제거합니다
 * XSS 공격을 방지하기 위해 스크립트 태그, 이벤트 핸들러 등을 제거
 *
 * @param svgString - 정리할 SVG 문자열
 * @returns 보안 처리된 SVG 문자열
 */
export function sanitizeSvg(svgString: string): string {
  return svgString
    // <script> 태그 제거
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // javascript: 프로토콜 제거
    .replace(/javascript:/gi, '')
    // 이벤트 핸들러 속성 제거 (onclick, onload, etc.)
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '')
    // 위험한 태그를 안전한 태그로 대체
    .replace(/<iframe/gi, '<div')
    .replace(/<\/iframe>/gi, '</div>')
    .replace(/<object/gi, '<div')
    .replace(/<\/object>/gi, '</div>');
}

/**
 * SVG의 크기를 정규화하고 최대 크기 제한을 적용합니다
 * 기존 width/height 속성을 제거하고 새로운 크기 제한을 추가
 *
 * @param svgString - 크기를 조정할 SVG 문자열
 * @param maxWidth - 최대 너비 (기본값: 500px)
 * @param maxHeight - 최대 높이 (기본값: 400px)
 * @returns 크기가 정규화된 SVG 문자열
 */
export function normalizeSvgSize(
  svgString: string,
  maxWidth: number = 500,
  maxHeight: number = 400
): string {
  if (!svgString.includes('<svg')) {
    return svgString;
  }

  let normalizedSvg = svgString;

  // 기존 width, height 속성 제거
  normalizedSvg = normalizedSvg.replace(/\s+width="[^"]*"/gi, '');
  normalizedSvg = normalizedSvg.replace(/\s+height="[^"]*"/gi, '');

  // 새로운 크기 제한 추가
  normalizedSvg = normalizedSvg.replace(
    /<svg/i,
    `<svg width="100%" height="100%" style="max-width:${maxWidth}px;max-height:${maxHeight}px;"`
  );

  return normalizedSvg;
}

/**
 * SVG 이미지를 보안 처리하고 크기를 정규화합니다
 * sanitizeSvg + normalizeSvgSize를 순차적으로 적용
 *
 * @param svgString - 처리할 SVG 문자열
 * @param maxWidth - 최대 너비 (선택적)
 * @param maxHeight - 최대 높이 (선택적)
 * @returns 완전히 처리된 SVG 문자열
 */
export function processSvgImage(
  svgString: string,
  maxWidth?: number,
  maxHeight?: number
): string {
  if (!svgString || typeof svgString !== 'string') {
    return '';
  }

  const sanitized = sanitizeSvg(svgString);
  const normalized = normalizeSvgSize(sanitized, maxWidth, maxHeight);

  return normalized;
}
