// Sample the scene before drawing the atlas. localUV is 0..1 in the FX quad.
// quadUVSize is quad size in pixels divided by scene size. Frame is zero based.
vec2 qiUV(vec2 sceneUV,vec2 localUV,vec2 quadUVSize,float frame){
 vec2 p=(localUV-0.5)*512.0;
 float d=length(p), shift=0.0;
 for(int k=0;k<3;k++){
  float h=frame-13.0-4.0*float(k);
  if(h>=0.0){
   float z=(d-0.86*(222.0-213.0*exp(-0.135*h)))/10.0;
   shift+=8.0*z*exp(-z*z-0.093*h)*smoothstep(0.0,2.0,h);
  }
 }
 return clamp(sceneUV+quadUVSize*p/max(1.0,d)*(shift/512.0)*(1.0-smoothstep(46.0,63.0,frame)),0.0,1.0);
}
