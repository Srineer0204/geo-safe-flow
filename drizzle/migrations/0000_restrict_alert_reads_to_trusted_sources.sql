DROP POLICY IF EXISTS "Authenticated users can view alerts" ON public.alerts;
CREATE POLICY "Authenticated users can view trusted safety alerts"
ON public.alerts
FOR SELECT
TO authenticated
USING (source IN ('NOAA Weather Service', 'USGS Earthquake Hazards Program'));